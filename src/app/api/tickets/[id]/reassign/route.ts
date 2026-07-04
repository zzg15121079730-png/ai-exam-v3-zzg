import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { currentRole, targetStore, reason } = body;

    if (currentRole !== "ADMIN" && currentRole !== "QC_LEADER" && currentRole !== "APPROVER_L2") {
      return NextResponse.json({ success: false, error: "越权操作：只有总部管理员或主管可以进行工单兜底转交" }, { status: 403 });
    }

    const ticket = await prisma.exceptionTicket.findUnique({
      where: { id },
      include: { waybill: true }
    });

    if (!ticket) {
      return NextResponse.json({ success: false, error: "工单不存在" }, { status: 404 });
    }

    // 更新运单快照所属的网点以实现归属转移
    if (ticket.waybillId && targetStore) {
      await prisma.waybillSnapshot.update({
        where: { id: ticket.waybillId },
        data: { receiverStore: targetStore }
      });
    }

    // 写入流转转交日志记录留痕
    await prisma.approvalRecord.create({
      data: {
        ticketId: id,
        approver: "SYSTEM_REASSIGN_DAEMON",
        level: ticket.status === "APPROVAL_L2" ? 2 : 1,
        opinion: `[账号离职/禁用兜底转交] 因原网点审批责任人不可用，总部将该工单紧急转交至 [${targetStore}] 处理。转交原因: ${reason || "未指明"}`,
        result: "APPROVED"
      }
    });

    return NextResponse.json({
      success: true,
      message: `该异常工单已成功被兜底重定向到: ${targetStore}`
    });

  } catch (error: any) {
    console.error("Reassign API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
