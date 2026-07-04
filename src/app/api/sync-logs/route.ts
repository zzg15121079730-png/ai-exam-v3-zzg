import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "20");

    const [total, logs] = await prisma.$transaction([
      prisma.apiSyncLog.count(),
      prisma.apiSyncLog.findMany({
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      })
    ]);

    // 计算最近 100 条同步调用的成功率
    const last100 = await prisma.apiSyncLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      select: { success: true }
    });
    const successCount = last100.filter(l => l.success).length;
    const successRate = last100.length > 0 ? (successCount / last100.length) * 100 : 100;

    return NextResponse.json({
      success: true,
      total,
      items: logs,
      successRate: Math.round(successRate),
      page,
      pageSize,
    });
  } catch (error: any) {
    console.error("GET sync logs error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
