const { PrismaClient } = require('../src/generated/client');
const prisma = new PrismaClient();

async function main() {
  console.log("正在初始化 V3 模拟数据 (200+ 工单)...");

  // 1. 清理除 V2 外的旧 V3 数据，避免主键冲突
  await prisma.payoutRecord.deleteMany();
  await prisma.inventoryRecord.deleteMany();
  await prisma.approvalRecord.deleteMany();
  await prisma.scanRecord.deleteMany();
  await prisma.exceptionTicket.deleteMany();
  await prisma.waybillSnapshot.deleteMany();
  await prisma.apiSyncLog.deleteMany();

  // 确保有品控规则
  const ruleCount = await prisma.qcRule.count();
  if (ruleCount === 0) {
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

  const rules = await prisma.qcRule.findMany();
  const qtyRule = rules.find(r => r.conditionType === "QTY_DIFF");
  const dmgRule = rules.find(r => r.conditionType === "DAMAGE");

  // 准备要生成的数据
  const countToGenerate = 220;
  const statuses = ["PENDING_APPROVAL", "APPROVAL_L1", "APPROVAL_L2", "COMPLETED", "CLOSED"];
  const sources = ["SCAN_TRIGGER", "MANUAL_REPORT"];
  const operators = ["张网点 (操作员)", "王仓库 (操作员)", "李扫条 (操作员)"];
  const approversL1 = ["李网主管 (L1审批)", "刘网点 (L1审批)"];
  const approversL2 = ["王财务 (L2审批)", "陈财务 (L2审批)"];

  const logisticsTypes = ["LOGISTICS_LOSS", "LOGISTICS_DAMAGE", "LOGISTICS_REJECT", "LOGISTICS_TIMEOUT", "LOGISTICS_ADDR_ERR"];
  const qcTypes = ["QC_QTY_DIFF", "QC_DAMAGE", "QC_SPEC_ERR", "QC_LABEL_ERR"];
  
  const stores = ["上海闵行莘庄店", "北京朝阳三里屯店", "深圳南山科技园店", "广州天河体育中心店", "杭州西湖断桥店"];
  const names = ["张三", "李四", "王五", "赵六", "钱七", "孙八", "周九", "吴十"];
  const phones = ["13800138000", "13911112222", "18888889999", "15066667777", "17655554444"];
  const addresses = [
    "上海市闵行区莘东路100号",
    "北京市朝阳区工体北路8号",
    "深圳市南山区科苑北路18号",
    "广州市天河区天河路200号",
    "杭州市西湖区南山路50号"
  ];
  const skus = [
    { code: "SKU-IPHONE15", name: "iPhone 15 Pro", spec: "256G 黑色" },
    { code: "SKU-MACBOOK", name: "MacBook Air M3", spec: "16G + 512G" },
    { code: "SKU-KEYBOARD", name: "机械键盘 87键", spec: "茶轴 蓝牙版" },
    { code: "SKU-HEADPHONE", name: "降噪蓝牙耳机", spec: "灰色" },
    { code: "SKU-MOUSE", name: "无线人体工学鼠标", spec: "黑色" }
  ];

  console.log(`正在循环生成 ${countToGenerate} 组关联数据...`);
  
  // 批量进行运单快照及工单数据的生成
  for (let i = 0; i < countToGenerate; i++) {
    const id = `wb-seed-${100000 + i}`;
    const store = stores[i % stores.length];
    const name = names[i % names.length];
    const phone = phones[i % phones.length];
    const address = addresses[i % addresses.length];
    const sku = skus[i % skus.length];
    const amount = (i % 5 + 1) * 160.00; // 金额从 160 至 800

    // 1. 创建本地运单快照
    await prisma.waybillSnapshot.create({
      data: {
        id,
        externalCode: `EXT-SEED-${200000 + i}`,
        receiverStore: store,
        receiverName: name,
        receiverPhone: phone,
        receiverAddress: address,
        amount: amount,
        syncTime: new Date(Date.now() - (i * 15 * 60000)) // 同步时间递推
      }
    });

    // 2. 选择来源和状态
    const source = sources[i % sources.length];
    const status = statuses[i % statuses.length];
    const operator = operators[i % operators.length];
    
    let type = "";
    if (source === "SCAN_TRIGGER") {
      type = qcTypes[i % qcTypes.length];
    } else {
      type = logisticsTypes[i % logisticsTypes.length];
    }

    // 3. 创建工单
    const ticket = await prisma.exceptionTicket.create({
      data: {
        waybillId: id,
        source,
        type,
        status,
        submitter: operator,
        resubmitCount: i % 3,
        description: `数据填充自动模拟工单：[${type}] 异常。上报明细：${sku.name} 数量错误或破损，人工核实无误。`,
        createdAt: new Date(Date.now() - (i * 12 * 60000))
      }
    });

    // 4. 根据来源，创建关联的扫描记录
    if (source === "SCAN_TRIGGER") {
      const quantity = i % 3 + 1;
      let qcStatus = "HOLD";
      if (status === "COMPLETED") {
        qcStatus = "RELEASED";
      } else if (status === "CLOSED") {
        qcStatus = "RELEASED";
      }

      await prisma.scanRecord.create({
        data: {
          waybillId: id,
          skuCode: sku.code,
          skuName: sku.name,
          quantity,
          operator,
          result: "ABNORMAL",
          qcStatus,
          ruleId: type === "QC_QTY_DIFF" ? qtyRule?.id : dmgRule?.id,
          ticketId: ticket.id,
          remark: "模拟少件或外观划损拦截",
          scanTime: new Date(Date.now() - (i * 12 * 60000))
        }
      });
    }

    // 5. 根据状态，创建审批历史
    if (status !== "PENDING_APPROVAL") {
      // 增加一级审批
      await prisma.approvalRecord.create({
        data: {
          ticketId: ticket.id,
          approver: approversL1[i % approversL1.length],
          level: 1,
          opinion: "核查真实，少件破损符合上报情况，通过送审。",
          result: "APPROVED",
          actionTime: new Date(Date.now() - (i * 11 * 60000))
        }
      });

      // 如果是二级或完成状态，再加二级审批
      if (status === "APPROVAL_L2" || status === "COMPLETED") {
        await prisma.approvalRecord.create({
          data: {
            ticketId: ticket.id,
            approver: approversL2[i % approversL2.length],
            level: 2,
            opinion: status === "COMPLETED" ? "金额复合对账要求，通过审批结案。" : "驳回重提或二级挂账中",
            result: status === "COMPLETED" ? "APPROVED" : "REJECTED",
            actionTime: new Date(Date.now() - (i * 10 * 60000))
          }
        });
      }
    }

    // 6. 如果已完成 (COMPLETED)，创建对应的 Payout 赔付记录和库存记录
    if (status === "COMPLETED") {
      const direction = source === "SCAN_TRIGGER" ? "RECOVERY_SUPPLIER" : "COMPENSATE_CUSTOMER";
      
      await prisma.payoutRecord.create({
        data: {
          ticketId: ticket.id,
          direction,
          amount: amount,
          status: "PAID",
          accountingMethod: source === "SCAN_TRIGGER" ? "月结供应商账单扣减" : "原路退款至用户原账户",
          createdAt: new Date(Date.now() - (i * 9 * 60000))
        }
      });

      await prisma.inventoryRecord.create({
        data: {
          ticketId: ticket.id,
          skuCode: sku.code,
          changeQty: source === "SCAN_TRIGGER" ? quantity = (i % 3 + 1) : -1,
          type: source === "SCAN_TRIGGER" ? "QC_HOLD_UNLOCK" : "RE_SHIPPING_DEDUCT",
          createdAt: new Date(Date.now() - (i * 9 * 60000))
        }
      });
    }
  }

  // 7. 填充 API 同步日志 60 条
  console.log("正在填充系统接口同步监控日志...");
  for (let j = 0; j < 65; j++) {
    const isSuccess = j !== 12 && j !== 34 && j !== 45; // 模拟95%成功率
    await prisma.apiSyncLog.create({
      data: {
        apiName: j % 2 === 0 ? `GET /api/v2/mock/waybills/wb-seed-${100000 + (j % countToGenerate)}` : `POST /api/v2/mock/waybills/validate-sku`,
        requestParams: JSON.stringify({ waybillId: `wb-seed-${100000 + (j % countToGenerate)}`, skuCode: "SKU-IPHONE15" }),
        responseContent: isSuccess ? JSON.stringify({ success: true, isValid: true }) : "API Timeout 3000ms",
        success: isSuccess,
        latency: isSuccess ? (j % 5 + 1) * 35 : 3000,
        createdAt: new Date(Date.now() - (j * 18 * 60000))
      }
    });
  }

  console.log(`数据生成完毕！共向 PostgreSQL 中导入了 ${countToGenerate} 条快照与工单数据，以及 65 条 API 同步日志。`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
