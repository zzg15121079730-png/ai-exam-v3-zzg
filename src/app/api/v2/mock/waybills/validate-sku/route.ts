import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 内置的运单 SKU 关联关系（与 waybills/[id]/route.ts 保持一致）
const BUILT_IN_SKU_MAP: Record<string, string[]> = {
  "wb-001": ["sku-iph15"],
  "wb-002": ["sku-macpro"],
  "wb-003": ["sku-airpods"],
  "wb-004": ["sku-watch"],
  "wb-005": ["sku-ipad"],
};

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

    // 优先从内置演示 SKU 映射中查（覆盖 wb-001~wb-005）
    if (BUILT_IN_SKU_MAP[waybillId]) {
      const isValid = BUILT_IN_SKU_MAP[waybillId].includes(skuCode);
      return NextResponse.json({ success: true, isValid, waybillId, skuCode });
    }

    // 尝试从 WaybillSnapshot 表查（V3 已缓存的运单）
    const snapshot = await prisma.waybillSnapshot.findFirst({
      where: { id: waybillId }
    });
    if (snapshot) {
      const isValid = snapshot.skuCode === skuCode;
      return NextResponse.json({ success: true, isValid, waybillId, skuCode });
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
      isValid: !!waybill,
      waybillId,
      skuCode
    });
  } catch (error: any) {
    console.error("V2 mock validate-sku error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
