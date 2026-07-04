import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_APPROVAL_CONFIG } from "@/utils/stateMachine";

export async function GET() {
  try {
    // 1. 获取审批配置
    let config = { ...DEFAULT_APPROVAL_CONFIG };
    const dbConfig = await prisma.mappingRule.findUnique({
      where: { fingerprint: "v3-approval-config" }
    });
    if (dbConfig) {
      config = { ...config, ...JSON.parse(dbConfig.mappings) };
    }

    // 2. 获取品控规则列表
    const rules = await prisma.qcRule.findMany({
      orderBy: { createdAt: "asc" }
    });

    return NextResponse.json({
      success: true,
      config,
      rules
    });
  } catch (error: any) {
    console.error("GET rules config error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, configData, ruleId, severity, initApprovalLevel, threshold } = body;

    // 如果是更新通用配置
    if (type === "CONFIG") {
      await prisma.mappingRule.upsert({
        where: { fingerprint: "v3-approval-config" },
        create: {
          fingerprint: "v3-approval-config",
          mappings: JSON.stringify(configData),
          templateName: "V3 审批流参数配置"
        },
        update: {
          mappings: JSON.stringify(configData)
        }
      });
      return NextResponse.json({ success: true, message: "参数配置已成功保存！" });
    }

    // 如果是更新具体的品控规则
    if (type === "RULE" && ruleId) {
      const updated = await prisma.qcRule.update({
        where: { id: ruleId },
        data: {
          severity,
          initApprovalLevel: Number(initApprovalLevel),
          threshold: JSON.stringify(threshold)
        }
      });
      return NextResponse.json({ success: true, message: `品控规则「${updated.ruleName}」已更新！`, data: updated });
    }

    return NextResponse.json({ success: false, error: "未知操作类型" }, { status: 400 });

  } catch (error: any) {
    console.error("POST rules config error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
