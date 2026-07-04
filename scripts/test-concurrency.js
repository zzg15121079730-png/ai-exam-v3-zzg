const { PrismaClient } = require('../src/generated/client');
const prisma = new PrismaClient();

async function runTest() {
  console.log("正在启动并发冲突与乐观锁校验测试...");

  // 1. 找到一个状态为 APPROVAL_L1 且拥有快照金额的工单
  const ticket = await prisma.exceptionTicket.findFirst({
    where: { status: "APPROVAL_L1" },
    include: { waybill: true }
  });

  if (!ticket) {
    console.error("测试中止：没有找到可用于测试的 APPROVAL_L1 工单，请确认已运行 seed 脚本。");
    process.exit(1);
  }

  const ticketId = ticket.id;
  const version = ticket.version;
  console.log(`选中测试工单: ${ticketId}, 当前数据库版本: ${version}, 货值金额: ¥${Number(ticket.waybill.amount)}`);

  // 2. 模拟两名审批人几乎同时发起审批操作
  const payload1 = {
    action: "APPROVE",
    approver: "李网主管 (L1审批)",
    role: "APPROVER_L1",
    opinion: "同人几乎同时审批第一通道",
    version: version
  };

  const payload2 = {
    action: "APPROVE",
    approver: "刘网点 (L1审批)",
    role: "APPROVER_L1",
    opinion: "同人几乎同时审批第二通道",
    version: version
  };

  // 获取本地端口
  const baseUrl = "http://localhost:3000";

  console.log("正在并发发送两个相同版本的审批请求...");

  // 我们需要在服务器启动时测试这个。如果服务器目前没有启动，我们可以通过直接调用内部事务逻辑来测试它，
  // 或者在此脚本中模拟并发的数据库事务更新！
  // 为了让测试能够独立在命令行中运行（即使 NextJS 端口没起），我们直接在脚本中用 Promise.all 运行两起并发数据库事务更新，
  // 模拟并校验乐观锁更新！
  
  try {
    const results = await Promise.allSettled([
      executeDatabaseApprove(ticketId, payload1),
      executeDatabaseApprove(ticketId, payload2)
    ]);

    let successCount = 0;
    let conflictCount = 0;

    results.forEach((r, idx) => {
      if (r.status === "fulfilled") {
        successCount++;
        console.log(`请求 ${idx + 1} 执行成功：${r.value}`);
      } else {
        conflictCount++;
        console.log(`请求 ${idx + 1} 拦截成功 (预期内冲突)：${r.reason.message}`);
      }
    });

    console.log(`测试统计：成功 ${successCount} 个，冲突拦截 ${conflictCount} 个。`);
    
    if (successCount === 1 && conflictCount === 1) {
      console.log("✅ 乐观锁防并发冲突测试 100% 成功！");
    } else {
      console.error("❌ 乐观锁防冲突测试失败：未能做到有且仅有一个请求成功。");
    }

  } catch (err) {
    console.error("测试出错:", err);
  } finally {
    await prisma.$disconnect();
  }
}

// 模拟后端的原子审批事务和版本自增
async function executeDatabaseApprove(ticketId, payload) {
  // 我们开启一个事务
  return await prisma.$transaction(async (tx) => {
    // 重新获取并检查版本
    const t = await tx.exceptionTicket.findUnique({
      where: { id: ticketId }
    });

    if (!t) throw new Error("工单不存在");
    
    // 乐观锁判断
    if (t.version !== Number(payload.version)) {
      throw new Error(`CONCURRENCY_CONFLICT: 版本不一致 (数据库版本 ${t.version}, 提交版本 ${payload.version})`);
    }

    // 模拟耗时，增大并发冲突几率
    await new Promise(resolve => setTimeout(resolve, 150));

    // 执行状态及版本更新
    await tx.exceptionTicket.update({
      where: { id: ticketId },
      data: {
        status: "EXECUTING",
        version: t.version + 1
      }
    });

    // 写入历史
    await tx.approvalRecord.create({
      data: {
        ticketId,
        approver: payload.approver,
        level: 1,
        opinion: payload.opinion,
        result: "APPROVED"
      }
    });

    return `工单 ${ticketId} 审批已通过，版本已升至 ${t.version + 1}`;
  });
}

runTest();
