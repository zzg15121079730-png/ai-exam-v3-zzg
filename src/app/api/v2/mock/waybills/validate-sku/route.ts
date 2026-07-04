import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    // 检查 V2 仿真状态是否为离线
    const mockConfig = await prisma.mappingRule.findUnique({
      where: { fingerprint: "v2-mock-config" }
    });
    if (mockConfig) {
      const config = JSON.parse(mockConfig.mappings);
      if (config.v2Online === false) {
        return new NextResponse("V2 Service Unavailable (Simulated Offline)", { status: 503 });
      }
    }

    const { waybillId, skuCode } = await request.json();

    if (!waybillId || !skuCode) {
      return NextResponse.json({ success: false, error: "Missing waybillId or skuCode" }, { status: 400 });
    }

    // 从 V2 数据库表（waybills）中校验 SKU 是否归属指定运单
    const waybill = await prisma.waybill.findFirst({
      where: {
        id: waybillId,
        skuCode: skuCode
      }
    });

    return NextResponse.json({
      success: true,
      isValid: !!waybill
    });
  } catch (error: any) {
    console.error("V2 mock validate-sku error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
