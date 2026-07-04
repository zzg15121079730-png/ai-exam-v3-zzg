import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { StateMachine, DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const ticket = await prisma.exceptionTicket.findUnique({
      where: { id },
      include: {
        waybill: true,
        scanRecords: true,
        approvals: {
          orderBy: { actionTime: "asc" }
        },
        payouts: true,
        inventoryLogs: true,
      }
    });

    if (!ticket) {
      return NextResponse.json({ success: false, error: "工单不存在" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: ticket });
  } catch (error: any) {
    console.error("GET ticket detail error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// 重新提交工单（被驳回后重新修改提交）
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { description, submitter, role } = body;

    // 获取当前工单
    const ticket = await prisma.exceptionTicket.findUnique({
      where: { id },
      include: { waybill: true }
    });

    if (!ticket) {
      return NextResponse.json({ success: false, error: "工单不存在" }, { status: 404 });
    }

    // 只能重新提交被拒绝后处于待审批/待提交状态的工单，或者是未完成/已关闭的允许修改？
    // 状态为 PENDING_APPROVAL 时表明驳回了
    if (ticket.status !== "PENDING_APPROVAL") {
      return NextResponse.json({ success: false, error: `操作失败：只有处于待审批 (PENDING_APPROVAL) 状态的驳回工单才能重新提交` }, { status: 400 });
    }

    // 检查重提次数上限
    if (ticket.resubmitCount >= DEFAULT_APPROVAL_CONFIG.resubmitLimit) {
      // 超过次数限制，将工单置为强制关闭 CLOSED 状态
      await prisma.exceptionTicket.update({
        where: { id },
        data: {
          status: "CLOSED",
          description: ticket.description + ` | [重新提交失败] 超过重提上限 ${DEFAULT_APPROVAL_CONFIG.resubmitLimit} 次，工单已强制关闭。`
        }
      });
      return NextResponse.json({
        success: false,
        error: `上报拦截：该工单已达到重新提交次数上限 (${DEFAULT_APPROVAL_CONFIG.resubmitLimit}次)，已被系统自动强制关闭 (CLOSED)。`
      }, { status: 400 });
    }

    // 根据货值重新评定流向
    const amount = Number(ticket.waybill.amount) || 0;
    const nextStatus = StateMachine.getInitialStatus(amount, ticket.source);

    // 更新工单信息，并将重提计数递增，状态重置为审批中
    const updatedTicket = await prisma.exceptionTicket.update({
      where: { id },
      data: {
        status: nextStatus,
        resubmitCount: ticket.resubmitCount + 1,
        description: description || ticket.description,
        version: ticket.version + 1, // 增加版本
      }
    });

    return NextResponse.json({
      success: true,
      message: `重提成功：工单已重新流转至审批流 [${nextStatus}]。当前为第 ${ticket.resubmitCount + 1} 次重新提交。`,
      data: updatedTicket
    });

  } catch (error: any) {
    console.error("Resubmit ticket error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
