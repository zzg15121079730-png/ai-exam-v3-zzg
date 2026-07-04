import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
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

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "20");

    const whereClause: any = {};
    if (search) {
      whereClause.OR = [
        { id: { contains: search, mode: "insensitive" } },
        { externalCode: { contains: search, mode: "insensitive" } },
        { receiverName: { contains: search, mode: "insensitive" } },
        { receiverStore: { contains: search, mode: "insensitive" } },
      ];
    }

    const [total, items] = await prisma.$transaction([
      prisma.waybill.count({ where: whereClause }),
      prisma.waybill.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    // 格式化输出并附加模拟金额
    const mappedItems = items.map(w => ({
      id: w.id,
      externalCode: w.externalCode,
      receiverStore: w.receiverStore,
      receiverName: w.receiverName,
      receiverPhone: w.receiverPhone,
      receiverAddress: w.receiverAddress,
      skuCode: w.skuCode,
      skuName: w.skuName,
      quantity: w.quantity,
      skuSpec: w.skuSpec,
      remark: w.remark,
      batchId: w.batchId,
      amount: (w.quantity || 1) * 120.00,
      createdAt: w.createdAt,
    }));

    return NextResponse.json({
      success: true,
      total,
      items: mappedItems,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (error: any) {
    console.error("V2 mock GET waybills list error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
