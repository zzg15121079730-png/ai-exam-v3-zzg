import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { StateMachine } from "@/utils/stateMachine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ticketId, approver, role, reason } = body;

    if (!ticketId || !approver || !role || !reason) {
      return NextResponse.json({ success: false, error: "缺少必要字段 (ticketId, approver, role, reason)" }, { status: 400 });
    }

    // 1. 权限拦截：仅限品控主管或管理员操作放行
    if (role !== "QC_LEADER" && role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "越权操作：只有品控主管或管理员允许进行误判快速放行" }, { status: 403 });
    }

    // 2. 查询工单详情
    const ticket = await prisma.exceptionTicket.findUnique({
      where: { id: ticketId },
      include: { scanRecords: true }
    });

    if (!ticket) {
      return NextResponse.json({ success: false, error: "工单不存在" }, { status: 404 });
    }

    // 已结案或已完成的工单不能放行
    if (ticket.status === "COMPLETED" || ticket.status === "CLOSED") {
      return NextResponse.json({ success: false, error: "操作失败：该工单已结案，无需放行。" }, { status: 400 });
    }

    // 3. 执行事务：解锁批次、关闭工单、创建审计日志及库存解锁流水
    await prisma.$transaction(async (tx) => {
      // a. 将绑定在此工单的所有暂扣扫描记录解锁状态更新为 RELEASED
      await tx.scanRecord.updateMany({
        where: { ticketId: ticketId, qcStatus: "HOLD" },
        data: { qcStatus: "RELEASED" }
      });

      // b. 创建审批放行记录
      await tx.approvalRecord.create({
        data: {
          ticketId,
          approver,
          level: 1,
          opinion: `[品控主管误判复核快速放行] 原因: ${reason}`,
          result: "APPROVED"
        }
      });

      // c. 将工单更新为已关闭 (CLOSED) 并留下放行原因
      await tx.exceptionTicket.update({
        where: { id: ticketId },
        data: {
          status: "CLOSED",
          description: ticket.description + ` | [快速放行关闭] 原因: ${reason}`
        }
      });

      // d. 写入库存解锁日志
      for (const record of ticket.scanRecords) {
        if (record.qcStatus === "HOLD") {
          await tx.inventoryRecord.create({
            data: {
              ticketId,
              skuCode: record.skuCode,
              changeQty: record.quantity, // 加回库存 (解锁)
              type: "QC_HOLD_UNLOCK"
            }
          });
        }
      }
    });

    return NextResponse.json({
      success: true,
      message: `品控主管 [${approver}] 已成功放行此暂扣批次，工单已关闭。`
    });

  } catch (error: any) {
    console.error("Quick release API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
