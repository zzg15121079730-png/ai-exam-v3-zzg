import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { V2Service } from "@/lib/v2Service";
import { StateMachine, DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

// 初始化默认规则
async function ensureDefaultRules() {
  const count = await prisma.qcRule.count();
  if (count === 0) {
    await prisma.qcRule.createMany({
      data: [
        {
          ruleName: "少件判定规则",
          conditionType: "QTY_DIFF",
          threshold: JSON.stringify({ minQtyDiff: 1 }),
          severity: "HIGH",
          autoTicket: true,
          initApprovalLevel: 2,
        },
        {
          ruleName: "包装破损判定规则",
          conditionType: "DAMAGE",
          threshold: JSON.stringify({ minDamageLevel: 2 }),
          severity: "MEDIUM",
   
          autoTicket: true,
          initApprovalLevel: 1,
        },
        {
          ruleName: "规格不符判定规则",
          conditionType: "SPEC",
          threshold: JSON.stringify({ specMatch: false }),
          severity: "LOW",
          autoTicket: true,
          initApprovalLevel: 1,
        }
      ]
    });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDefaultRules();
    
    const body = await request.json();
    const { waybillId, skuCode, quantity, operator, remark, damageLevel, specMatch, org, role } = body;

    if (!waybillId || !skuCode || !operator) {
      return NextResponse.json({ success: false, error: "缺少必要字段 (waybillId, skuCode, operator)" }, { status: 400 });
    }

    // 1. 调用 V2 接口进行运单真实性校验并同步快照
    const host = request.headers.get("host"); const protocol = request.headers.get("x-forwarded-proto") || "http"; const origin = `${protocol}://${host}`; const waybill = await V2Service.fetchWaybillAndSync(waybillId, origin);
    if (!waybill) {
      return NextResponse.json({ success: false, error: "运单校验失败：运单在 V2 系统中不存在" }, { status: 400 });
    }

    // 2. 调用 V2 接口进行 SKU 归属校验
    const isSkuValid = await V2Service.validateSku(waybillId, skuCode, origin);
    if (!isSkuValid) {
      return NextResponse.json({ success: false, error: `SKU 归属校验失败：该 SKU (${skuCode}) 不属于运单明细` }, { status: 400 });
    }

    // 2.5 租户归属校验：校验运单所属门店是否与扫描网点一致 (非 ADMIN / QC_LEADER)
    if (org && role !== "ADMIN" && role !== "QC_LEADER") {
      if (waybill.receiverStore && waybill.receiverStore !== org) {
        return NextResponse.json({
          success: false,
          error: `越权操作：该运单属于 [${waybill.receiverStore}] 门店，与您当前所在的网点 [${org}] 不符，不允许跨租户进行品控扫描！`
        }, { status: 403 });
      }
    }

    // 3. 执行规则判定
    let isAbnormal = false;
    let hitRuleId: string | null = null;
    let hitRuleName = "";
    let abnormalType = "QC_QTY_DIFF";
    let severity = "LOW";
    let initApprovalLevel = 1;

    // 获取所有生效品控规则
    const rules = await prisma.qcRule.findMany();

    // 校验数量少发
    const waybillQty = waybill.quantity || 1;
    const qtyDiff = waybillQty - Number(quantity);
    if (qtyDiff > 0) {
      const qtyRule = rules.find(r => r.conditionType === "QTY_DIFF");
      if (qtyRule) {
        const threshold = JSON.parse(qtyRule.threshold);
        if (qtyDiff >= (threshold.minQtyDiff || 1)) {
          isAbnormal = true;
          hitRuleId = qtyRule.id;
          hitRuleName = qtyRule.ruleName;
          abnormalType = "QC_QTY_DIFF";
          severity = qtyRule.severity;
          initApprovalLevel = qtyRule.initApprovalLevel;
        }
      }
    }

    // 校验包装破损
    const damageLvl = Number(damageLevel) || 1;
    if (!isAbnormal && damageLvl >= 2) {
      const dmgRule = rules.find(r => r.conditionType === "DAMAGE");
      if (dmgRule) {
        const threshold = JSON.parse(dmgRule.threshold);
        if (damageLvl >= (threshold.minDamageLevel || 2)) {
          isAbnormal = true;
          hitRuleId = dmgRule.id;
          hitRuleName = dmgRule.ruleName;
          abnormalType = "QC_DAMAGE";
          severity = dmgRule.severity;
          initApprovalLevel = dmgRule.initApprovalLevel;
        }
      }
    }

    // 校验规格不符
    if (!isAbnormal && specMatch === false) {
      const specRule = rules.find(r => r.conditionType === "SPEC");
      if (specRule) {
        isAbnormal = true;
        hitRuleId = specRule.id;
        hitRuleName = specRule.ruleName;
        abnormalType = "QC_SPEC_ERR";
        severity = specRule.severity;
        initApprovalLevel = specRule.initApprovalLevel;
      }
    }

    // 如果操作人员在备注中主动填写了异常描述且没命中上述规则，默认设为轻微异常
    if (!isAbnormal && remark && (remark.includes("破损") || remark.includes("错误") || remark.includes("少发"))) {
      isAbnormal = true;
      abnormalType = "QC_BATCH_ERR";
    }

    // 4. 幂等性处理：检查是否已存在此批次 SKU 的未结案品控工单
    let activeTicket = await prisma.exceptionTicket.findFirst({
      where: {
        waybillId: waybillId,
        source: "SCAN_TRIGGER",
        status: {
          notIn: ["COMPLETED", "CLOSED"]
        },
        scanRecords: {
          some: {
            skuCode: skuCode
          }
        }
      }
    });

    let scanRecordResult = "PASSED";
    let qcStatus = "NONE";
    let ticketId: string | null = null;
    let message = "扫描通过，无品控异常。";

    if (isAbnormal) {
      scanRecordResult = "ABNORMAL";
      qcStatus = "HOLD"; // 品控暂扣，批次锁定
      message = `品控拦截！命中规则「${hitRuleName || "人工备注异常"}」，货品已暂扣锁仓。`;

      // 事务开始：如果是新异常且无 open 工单，创建工单
      if (!activeTicket) {
        const ticketStatus = initApprovalLevel === 2 ? "APPROVAL_L2" : "APPROVAL_L1";
        
        activeTicket = await prisma.exceptionTicket.create({
          data: {
            waybillId: waybillId,
            source: "SCAN_TRIGGER",
            type: abnormalType,
            status: ticketStatus,
            submitter: operator,
            description: `扫描品控拦截：命中了 [${hitRuleName || "品控拦截规则"}]。实扫数 ${quantity}，备注: ${remark || "无"}`,
          }
        });
        message += ` 已自动创建品控异常工单：${activeTicket.id}。`;
      } else {
        message += ` 该批次已存在未关闭品控工单 (工单号: ${activeTicket.id})，本次扫描记录已合并挂接。`;
      }
      ticketId = activeTicket.id;
    } else {
      qcStatus = "RELEASED"; // 正常放行
    }

    // 5. 写入扫描记录表（ScanRecord）和库存表（如果是暂扣，记录锁定流水）
    const scanRecord = await prisma.$transaction(async (tx) => {
      const record = await tx.scanRecord.create({
        data: {
          waybillId,
          skuCode,
          skuName: waybill.skuName || "未知SKU",
          quantity: Number(quantity),
          operator,
          result: scanRecordResult,
          qcStatus,
          ruleId: hitRuleId,
          ticketId,
          remark: remark || null,
        }
      });

      // 如果发生了品控暂扣锁仓，写入库存日志记录锁定
      if (qcStatus === "HOLD") {
        await tx.inventoryRecord.create({
          data: {
            ticketId,
            skuCode,
            changeQty: -Number(quantity), // 锁定库存为负值变动
            type: "QC_HOLD_LOCK",
          }
        });
      }

      return record;
    });

    return NextResponse.json({
      success: true,
      message,
      data: {
        scanRecordId: scanRecord.id,
        result: scanRecordResult,
        qcStatus,
        ticketId
      }
    });

  } catch (error: any) {
    console.error("Scan API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
