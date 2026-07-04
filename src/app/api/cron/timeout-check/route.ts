import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

export async function POST(request: Request) {
  try {
    // 获取当前动态配置
    let config = { ...DEFAULT_APPROVAL_CONFIG };
    const dbConfig = await prisma.mappingRule.findUnique({
      where: { fingerprint: "v3-approval-config" }
    });
    if (dbConfig) {
      config = { ...config, ...JSON.parse(dbConfig.mappings) };
    }

    const now = new Date();
    const results: string[] = [];

    // --- 1. 品控暂扣超时检测与强制升级 (qcHoldTimeoutMs) ---
    const qcHoldTimeoutLimit = new Date(now.getTime() - config.qcHoldTimeoutMs);
    const expiredHolds = await prisma.scanRecord.findMany({
      where: {
        qcStatus: "HOLD",
        scanTime: { lt: qcHoldTimeoutLimit },
        ticketId: { not: null }
      },
      include: { ticket: true }
    });

    for (const hold of expiredHolds) {
      if (hold.ticket && hold.ticket.status === "APPROVAL_L1") {
        await prisma.$transaction([
          prisma.exceptionTicket.update({
            where: { id: hold.ticket.id },
            data: { status: "APPROVAL_L2" }
          }),
          prisma.approvalRecord.create({
            data: {
              ticketId: hold.ticket.id,
              approver: "SYSTEM_DAEMON",
              level: 1,
              opinion: `[系统定时任务] 品控暂扣超过 ${config.qcHoldTimeoutMs / (60 * 60 * 1000)} 小时未处理，强制升级为二级审批。`,
              result: "APPROVED"
            }
          })
        ]);
        results.push(`品控暂扣工单 ${hold.ticket.id} 超过品控时限，已自动升级二级审批。`);
      }
    }

    // --- 2. 审批超时检测与自动处理 (approvalTimeoutMs) ---
    const approvalTimeoutLimit = new Date(now.getTime() - config.approvalTimeoutMs);
    
    // a. 一级审批超时 -> 自动升级为二级审批
    const expiredL1Tickets = await prisma.exceptionTicket.findMany({
      where: {
        status: "APPROVAL_L1",
        updatedAt: { lt: approvalTimeoutLimit }
      }
    });

    for (const ticket of expiredL1Tickets) {
      await prisma.$transaction([
        prisma.exceptionTicket.update({
          where: { id: ticket.id },
          data: { status: "APPROVAL_L2" }
        }),
        prisma.approvalRecord.create({
          data: {
            ticketId: ticket.id,
            approver: "SYSTEM_DAEMON",
            level: 1,
            opinion: `[系统定时任务] 一级审批超时 ${config.approvalTimeoutMs / (60 * 60 * 1000)} 小时未处理，系统自动升级至二级审批。`,
            result: "APPROVED"
          }
        })
      ]);
      results.push(`工单 ${ticket.id} 一级审批超时，已升级二级审批。`);
    }

    // b. 二级审批超时 -> 自动驳回为待重新提交 (PENDING_APPROVAL)
    const expiredL2Tickets = await prisma.exceptionTicket.findMany({
      where: {
        status: "APPROVAL_L2",
        updatedAt: { lt: approvalTimeoutLimit }
      }
    });

    for (const ticket of expiredL2Tickets) {
      await prisma.$transaction([
        prisma.exceptionTicket.update({
          where: { id: ticket.id },
          data: { status: "PENDING_APPROVAL" }
        }),
        prisma.approvalRecord.create({
          data: {
            ticketId: ticket.id,
            approver: "SYSTEM_DAEMON",
            level: 2,
            opinion: `[系统定时任务] 二级审批超时 ${config.approvalTimeoutMs / (60 * 60 * 1000)} 小时未处理，系统执行驳回兜底动作。`,
            result: "REJECTED"
          }
        })
      ]);
      results.push(`工单 ${ticket.id} 二级审批超时，系统已自动执行驳回。`);
    }

    return NextResponse.json({
      success: true,
      processedCount: results.length,
      details: results
    });

  } catch (error: any) {
    console.error("Timeout check API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
