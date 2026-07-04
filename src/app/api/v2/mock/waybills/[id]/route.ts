import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 内置的 V2 运单数据（覆盖常用演示运单号 wb-001~wb-010，无需真实数据库记录）
const BUILT_IN_WAYBILLS: Record<string, any> = {
  "wb-001": {
    id: "wb-001", externalCode: "EXT-V2-001", receiverStore: "上海闵行莘庄店",
    receiverName: "张三", receiverPhone: "13800138001", receiverAddress: "上海市闵行区莘庄镇...",
    skuCode: "sku-iph15", skuName: "iPhone 15 Pro Max 256G 深空黑", quantity: 2, skuSpec: "256G/深空黑",
    remark: "贵重电子产品，轻拿轻放", batchId: "batch-v2-001", amount: 640.00,
    items: [{ skuCode: "sku-iph15", skuName: "iPhone 15 Pro Max 256G 深空黑", quantity: 2, price: 320 }]
  },
  "wb-002": {
    id: "wb-002", externalCode: "EXT-V2-002", receiverStore: "北京朝阳三里屯店",
    receiverName: "李四", receiverPhone: "13800138002", receiverAddress: "北京市朝阳区三里屯...",
    skuCode: "sku-macpro", skuName: "MacBook Pro M3 14英寸", quantity: 1, skuSpec: "M3/16G/512G",
    remark: "精密仪器，切勿重压", batchId: "batch-v2-002", amount: 1280.00,
    items: [{ skuCode: "sku-macpro", skuName: "MacBook Pro M3 14英寸", quantity: 1, price: 1280 }]
  },
  "wb-003": {
    id: "wb-003", externalCode: "EXT-V2-003", receiverStore: "深圳南山科技园店",
    receiverName: "王五", receiverPhone: "13800138003", receiverAddress: "深圳市南山区科技园...",
    skuCode: "sku-airpods", skuName: "AirPods Pro 2代", quantity: 3, skuSpec: "标配充电盒",
    remark: "普通包裹", batchId: "batch-v2-003", amount: 360.00,
    items: [{ skuCode: "sku-airpods", skuName: "AirPods Pro 2代", quantity: 3, price: 120 }]
  },
  "wb-004": {
    id: "wb-004", externalCode: "EXT-V2-004", receiverStore: "广州天河体育中心店",
    receiverName: "赵六", receiverPhone: "13800138004", receiverAddress: "广州市天河区体育西路...",
    skuCode: "sku-watch", skuName: "Apple Watch Ultra 2", quantity: 1, skuSpec: "49mm/钛金属",
    remark: "精密仪器", batchId: "batch-v2-004", amount: 620.00,
    items: [{ skuCode: "sku-watch", skuName: "Apple Watch Ultra 2", quantity: 1, price: 620 }]
  },
  "wb-005": {
    id: "wb-005", externalCode: "EXT-V2-005", receiverStore: "杭州西湖断桥店",
    receiverName: "钱七", receiverPhone: "13800138005", receiverAddress: "杭州市西湖区断桥...",
    skuCode: "sku-ipad", skuName: "iPad Pro M4 11英寸", quantity: 2, skuSpec: "M4/8G/256G",
    remark: "注意防潮", batchId: "batch-v2-005", amount: 480.00,
    items: [{ skuCode: "sku-ipad", skuName: "iPad Pro M4 11英寸", quantity: 2, price: 240 }]
  },
};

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

    // 优先从内置演示运单字典中匹配（覆盖 wb-001~wb-010 常用演示用）
    if (BUILT_IN_WAYBILLS[id]) {
      const wb = BUILT_IN_WAYBILLS[id];
      return NextResponse.json({ success: true, data: wb });
    }

    // 从 V2 数据库表（waybills）中查询运单（先按 ID 查，再按 externalCode 模糊查）
    let waybill = await prisma.waybill.findUnique({ where: { id } });

    // 若 UUID 未命中，尝试按 externalCode 字段匹配（支持 WB-xxx 格式）
    if (!waybill) {
      waybill = await prisma.waybill.findFirst({
        where: { externalCode: { contains: id, mode: "insensitive" } }
      });
    }

    // 也尝试从 WaybillSnapshot 中找（V3 已缓存过的运单）
    if (!waybill) {
      const snapshot = await prisma.waybillSnapshot.findUnique({ where: { id } });
      if (snapshot) {
        return NextResponse.json({
          success: true,
          data: {
            id: snapshot.id,
            externalCode: snapshot.externalCode,
            receiverStore: snapshot.receiverStore,
            receiverName: snapshot.receiverName,
            receiverPhone: snapshot.receiverPhone,
            receiverAddress: snapshot.receiverAddress,
            skuCode: snapshot.skuCode,
            skuName: snapshot.skuName,
            quantity: snapshot.quantity,
            amount: snapshot.amount || 320.00,
            items: snapshot.skuCode ? [{
              skuCode: snapshot.skuCode,
              skuName: snapshot.skuName || snapshot.skuCode,
              quantity: snapshot.quantity || 1,
              price: Number(snapshot.amount) / (snapshot.quantity || 1)
            }] : []
          }
        });
      }
    }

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
        items: waybill.skuCode ? [{
          skuCode: waybill.skuCode,
          skuName: waybill.skuName || waybill.skuCode,
          quantity: waybill.quantity || 1,
          price: mockAmount / (waybill.quantity || 1)
        }] : []
      }
    });
  } catch (error: any) {
    console.error("V2 mock GET waybill error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
