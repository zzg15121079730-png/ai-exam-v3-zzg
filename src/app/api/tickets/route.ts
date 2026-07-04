import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { V2Service } from "@/lib/v2Service";
import { StateMachine, DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

// 工单列表及筛选
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const waybillId = searchParams.get("waybillId") || "";
    const status = searchParams.get("status") || "";
    const type = searchParams.get("type") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "20");
    const userRole = searchParams.get("role") || "";
    const userOrg = searchParams.get("org") || "";
    const lean = searchParams.get("lean") === "true"; // 精简模式：不加载 scanRecords，供大盘统计使用

    const whereClause: any = {};
    if (waybillId) {
      whereClause.waybillId = { contains: waybillId, mode: "insensitive" };
    }
    if (status) {
      whereClause.status = status;
    }
    if (type) {
      whereClause.type = type;
    }

    // 租户隔离校验：如果是网点操作员或主管，只能查看归属于自己门店/网点的工单
    if (userOrg && (userRole === "OPERATOR" || userRole === "APPROVER_L1")) {
      whereClause.waybill = {
        receiverStore: userOrg
      };
    }

    const [total, items] = await prisma.$transaction([
      prisma.exceptionTicket.count({ where: whereClause }),
      prisma.exceptionTicket.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          waybill: true,
          // lean 模式下跳过 scanRecords 的 N+1 关联，供大盘快速统计使用
          scanRecords: lean ? false : true,
          _count: lean ? { select: { scanRecords: true } } : false,
        }
      }),
    ]);

    return NextResponse.json({
      success: true,
      total,
      items,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });

  } catch (error: any) {
    console.error("GET tickets error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 手动异常工单上报
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { waybillId, type, description, submitter, role, org } = body;

    if (!waybillId || !type || !submitter || !role) {
      return NextResponse.json({ success: false, error: "缺少必要字段 (waybillId, type, submitter, role)" }, { status: 400 });
    }

    // 1. 真实性校验：发起异常上报时必须进行一次 V2 实时运单校验
    const waybill = await V2Service.fetchWaybillAndSync(waybillId);
    if (!waybill) {
      return NextResponse.json({ success: false, error: "上报失败：运单在 V2 系统中不存在" }, { status: 400 });
    }

    // 2. 租户归属校验：校验运单的门店是否与上报人所属分部一致 (非 ADMIN / QC_LEADER)
    if (org && role !== "ADMIN" && role !== "QC_LEADER") {
      if (waybill.receiverStore && waybill.receiverStore !== org) {
        return NextResponse.json({
          success: false,
          error: `越权操作：该运单属于 [${waybill.receiverStore}] 门店，与您所属的网点 [${org}] 不符，不允许跨租户上报！`
        }, { status: 403 });
      }
    }

    // 3. 数据隔离与权限校验：上报人角色权限校验
    if (!StateMachine.checkPermission(role, "ticket:create")) {
      return NextResponse.json({ success: false, error: "越权操作：当前角色无权进行异常工单上报" }, { status: 403 });
    }

    // 3. 重复上报拦截：同一运单存在同类型且未关闭的工单时，不允许再次上报
    const duplicate = await prisma.exceptionTicket.findFirst({
      where: {
        waybillId: waybillId,
        type: type,
        status: {
          notIn: ["COMPLETED", "CLOSED"]
        }
      }
    });

    if (duplicate) {
      return NextResponse.json({
        success: false,
        error: `上报拦截：该运单已存在一条处理中的同类型 (${type}) 异常工单 (工单号: ${duplicate.id})`
      }, { status: 400 });
    }

    // 4. 判定审批层级流向：根据金额分级
    const amount = waybill.amount || 0;
    const initialStatus = StateMachine.getInitialStatus(amount, "MANUAL_REPORT");

    // 5. 创建工单
    const ticket = await prisma.exceptionTicket.create({
      data: {
        waybillId: waybillId,
        source: "MANUAL_REPORT",
        type: type,
        status: initialStatus,
        submitter: submitter,
        description: description || `手工上报异常: ${type}`
      }
    });

    return NextResponse.json({
      success: true,
      message: `成功上报异常工单，由于运单金额为 ¥${amount}，工单已自动流转至 [${initialStatus}]。`,
      data: ticket
    });

  } catch (error: any) {
    console.error("POST ticket error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
