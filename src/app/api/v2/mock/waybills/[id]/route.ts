import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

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

    // 从 V2 数据库表（waybills）中查询运单
    const waybill = await prisma.waybill.findUnique({
      where: { id }
    });

    if (!waybill) {
      return NextResponse.json({ success: false, error: "Waybill not found" }, { status: 404 });
    }

    // 模拟运单金额 (货值金额)
    const mockAmount = (waybill.quantity || 1) * 120.00;

    return NextResponse.json({
      success: true,
      data: {
        id: waybill.id,
        externalCode: waybill.externalCode,
        receiverStore: waybill.receiverStore,
        receiverName: waybill.receiverName,
        receiverPhone: waybill.receiverPhone,
        receiverAddress: waybill.receiverAddress,
        skuCode: waybill.skuCode,
        skuName: waybill.skuName,
        quantity: waybill.quantity,
        skuSpec: waybill.skuSpec,
        remark: waybill.remark,
        batchId: waybill.batchId,
        amount: mockAmount,
      }
    });
  } catch (error: any) {
    console.error("V2 mock GET waybill error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
