import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { StateMachine, DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action, approver, role, opinion, version } = body;

    if (!action || !approver || !role || version === undefined) {
      return NextResponse.json({ success: false, error: "缺少必要字段 (action, approver, role, version)" }, { status: 400 });
    }

    // 1. 获取并锁定工单
    const ticket = await prisma.exceptionTicket.findUnique({
      where: { id },
      include: {
        waybill: true,
        scanRecords: true,
      }
    });

    if (!ticket) {
      return NextResponse.json({ success: false, error: "工单不存在" }, { status: 404 });
    }

    // 2. 幂等性与状态前置校验
    if (ticket.status === "COMPLETED" || ticket.status === "CLOSED" || ticket.status === "EXECUTING") {
      return NextResponse.json({ success: false, error: "操作拒绝：该工单已经被处理完毕，无法重复审批。" }, { status: 400 });
    }

    // 3. 并发冲突处理 (乐观锁机制)
    if (ticket.version !== Number(version)) {
      return NextResponse.json({
        success: false,
        error: "并发冲突：该工单已被其他审批人处理或更新，请刷新页面重新操作。"
      }, { status: 409 }); // 409 Conflict
    }

    // 4. 自批自核回避原则
    if (!StateMachine.canApprove(role, ticket.submitter, approver)) {
      return NextResponse.json({
        success: false,
        error: "合规拦截：上报人不能作为审批人审批自己提交的工单！"
      }, { status: 403 });
    }

    // 5. 权限与当前层级校验
    const currentStatus = ticket.status;
    if (currentStatus === "APPROVAL_L1") {
      if (role !== "APPROVER_L1" && role !== "APPROVER_L2" && role !== "QC_LEADER" && role !== "ADMIN") {
        return NextResponse.json({ success: false, error: "越权操作：当前工单需要一级审批权限" }, { status: 403 });
      }
    } else if (currentStatus === "APPROVAL_L2") {
      if (role !== "APPROVER_L2" && role !== "QC_LEADER" && role !== "ADMIN") {
        return NextResponse.json({ success: false, error: "越权操作：当前工单需要二级审批权限" }, { status: 403 });
      }
    } else {
      return NextResponse.json({ success: false, error: "工单当前状态无需审批" }, { status: 400 });
    }

    // 6. 执行审批流转逻辑 (事务级一致性联动)
    let nextStatus = ticket.status;
    const isApproved = action === "APPROVE";
    const amount = Number(ticket.waybill.amount) || 0;

    if (isApproved) {
      if (currentStatus === "APPROVAL_L1") {
        // 如果金额超过一级审批阈值 (但因为某种原因卡在一级，比如手动升级/超时)，流转至二级
        if (amount >= DEFAULT_APPROVAL_CONFIG.l1MaxAmount) {
          nextStatus = "APPROVAL_L2";
        } else {
          nextStatus = "EXECUTING"; // 直接进入执行联动
        }
      } else if (currentStatus === "APPROVAL_L2") {
        nextStatus = "EXECUTING";
      }
    } else {
      // 拒绝/驳回
      nextStatus = "PENDING_APPROVAL"; // 回退到草稿/待修改状态，允许重新提交
    }

    // 开始数据库一致性事务
    await prisma.$transaction(async (tx) => {
      // a. 写入审批历史记录
      await tx.approvalRecord.create({
        data: {
          ticketId: id,
          approver,
          level: currentStatus === "APPROVAL_L1" ? 1 : 2,
          opinion: opinion || (isApproved ? "同意" : "拒绝"),
          result: isApproved ? "APPROVED" : "REJECTED"
        }
      });

      // b. 更新工单状态和版本 (乐观锁递增)
      await tx.exceptionTicket.update({
        where: { id },
        data: {
          status: nextStatus,
          version: ticket.version + 1
        }
      });

      // c. 如果进入 EXECUTING (执行中)，自动联动执行下游动作，完成后闭环更新为 COMPLETED
      if (nextStatus === "EXECUTING") {
        const isQc = ticket.source === "SCAN_TRIGGER";
        
        // 1. 生成赔付记录 (必须包含赔付方向)
        const direction = isQc ? "RECOVERY_SUPPLIER" : "COMPENSATE_CUSTOMER"; // 品控向供应商追偿，物流赔付给客户
        await tx.payoutRecord.create({
          data: {
            ticketId: id,
            direction,
            amount: amount,
            status: "PAID", // 默认直接模拟支付成功
            accountingMethod: isQc ? "月结供应商账单扣减" : "原路退回至客户账户",
          }
        });

        // 2. 库存表变更联动
        if (isQc) {
          // 品控类异常：更新对应的扫描记录状态，并解锁锁定库存
          await tx.scanRecord.updateMany({
            where: { ticketId: id, qcStatus: "HOLD" },
            data: { qcStatus: "RELEASED" } // 模拟解锁放行，如果是退供应商，设为 RETURNED
          });

          for (const scan of ticket.scanRecords) {
            if (scan.qcStatus === "HOLD") {
              await tx.inventoryRecord.create({
                data: {
                  ticketId: id,
                  skuCode: scan.skuCode,
                  changeQty: scan.quantity, // 解锁：加回可用库存
                  type: "QC_HOLD_UNLOCK"
                }
              });
            }
          }
        } else {
          // 物流类异常库存联动
          if (ticket.type === "LOGISTICS_LOSS") {
            // 丢件需要重发货，从库存扣减1个
            await tx.inventoryRecord.create({
              data: {
                ticketId: id,
                skuCode: ticket.waybill.skuCode || "未知SKU",
                changeQty: -1,
                type: "RE_SHIPPING_DEDUCT"
              }
            });
          } else if (ticket.type === "LOGISTICS_REJECT" || ticket.type === "LOGISTICS_DAMAGE") {
            // 拒收或损坏退回，增加入库
            await tx.inventoryRecord.create({
              data: {
                ticketId: id,
                skuCode: ticket.waybill.skuCode || "未知SKU",
                changeQty: 1,
                type: "RETURNED_TO_STOCK"
              }
            });
          }
        }

        // 3. 终结工单状态为已完成 (COMPLETED)
        await tx.exceptionTicket.update({
          where: { id },
          data: {
            status: "COMPLETED"
          }
        });
      }
    });

    const statusLabels: Record<string, string> = {
      PENDING_APPROVAL: "已驳回至待重新提交",
      APPROVAL_L2: "已流转至二级审批",
      EXECUTING: "执行中",
      COMPLETED: "审批通过并完成联动执行"
    };

    return NextResponse.json({
      success: true,
      message: `处理成功：工单当前状态为 [${statusLabels[nextStatus] || nextStatus}]。`
    });

  } catch (error: any) {
    console.error("Approve API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
