import { prisma } from "./prisma";
import { v4 as uuidv4 } from "uuid";

export interface V2Waybill {
  id: string;
  externalCode?: string;
  receiverStore?: string;
  receiverName?: string;
  receiverPhone?: string;
  receiverAddress?: string;
  skuCode?: string;
  skuName?: string;
  quantity?: number;
  skuSpec?: string;
  remark?: string;
  batchId?: string;
  amount?: number;
}

export class V2Service {
  private static getBaseUrl(requestUrl?: string): string {
    if (process.env.V2_API_BASE) {
      return process.env.V2_API_BASE;
    }
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return "http://localhost:3000";
  }

  // 获取并同步运单信息到本地快照
  public static async fetchWaybillAndSync(waybillId: string, origin?: string): Promise<V2Waybill | null> {
    const baseUrl = origin || this.getBaseUrl();
    const url = `${baseUrl}/api/v2/mock/waybills/${waybillId}`;
    
    const requestUuid = uuidv4();
    const startTime = Date.now();
    let success = false;
    let responseText = "";
    
    let retries = 1;
    let lastError: any = null;
    let data: any = null;

    while (retries >= 0) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3秒超时

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Authorization": "Bearer v3_to_v2_secure_token_123456",
            "x-retry-uuid": requestUuid,
          },
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        responseText = await response.text();
        
        if (response.ok) {
          const json = JSON.parse(responseText);
          if (json.success && json.data) {
            data = json.data;
            success = true;
            break;
          }
        }
        throw new Error(`V2 API 响应失败 ${response.status}: ${responseText}`);
      } catch (err: any) {
        lastError = err;
        retries--;
        if (retries >= 0) {
          console.warn(`重试调用 V2 接口 (${url}):`, err.message);
          await new Promise(resolve => setTimeout(resolve, 200));
        }
      }
    }

    const latency = Date.now() - startTime;

    // 记录同步日志
    try {
      await prisma.apiSyncLog.create({
        data: {
          requestId: requestUuid,
          apiName: `GET /api/v2/mock/waybills/${waybillId}`,
          requestParams: JSON.stringify({ waybillId, requestUuid }),
          responseContent: responseText.slice(0, 1000) || (lastError ? lastError.message : "无返回"),
          success,
          latency,
        }
      });
    } catch (logErr) {
      console.error("写入同步日志失败:", logErr);
    }

    if (success && data) {
      // 计算货值金额：quantity * 120 (如果在运单中未定义，给予一个合理的默认值)
      const mockAmount = data.amount || ((data.quantity || 1) * 120.00);
      try {
        await prisma.waybillSnapshot.upsert({
          where: { id: data.id },
          create: {
            id: data.id,
            externalCode: data.externalCode || null,
            receiverStore: data.receiverStore || null,
            receiverName: data.receiverName || null,
            receiverPhone: data.receiverPhone || null,
            receiverAddress: data.receiverAddress || null,
            skuCode: data.skuCode || null,
            skuName: data.skuName || null,
            quantity: data.quantity || null,
            amount: mockAmount,
            syncTime: new Date(),
          },
          update: {
            externalCode: data.externalCode || null,
            receiverStore: data.receiverStore || null,
            receiverName: data.receiverName || null,
            receiverPhone: data.receiverPhone || null,
            receiverAddress: data.receiverAddress || null,
            skuCode: data.skuCode || null,
            skuName: data.skuName || null,
            quantity: data.quantity || null,
            amount: mockAmount,
            syncTime: new Date(),
          }
        });
      } catch (dbErr) {
        console.error("更新本地快照表出错:", dbErr);
      }
      return { ...data, amount: mockAmount };
    }

    // 降级处理：V2 挂了，读取本地快照
    console.warn(`V2 接口无法连接，正在降级读取本地缓存快照 (运单号: ${waybillId})`);
    try {
      const snapshot = await prisma.waybillSnapshot.findUnique({
        where: { id: waybillId }
      });
      if (snapshot) {
        return {
          id: snapshot.id,
          externalCode: snapshot.externalCode || undefined,
          receiverStore: snapshot.receiverStore || undefined,
          receiverName: snapshot.receiverName || undefined,
          receiverPhone: snapshot.receiverPhone || undefined,
          receiverAddress: snapshot.receiverAddress || undefined,
          skuCode: snapshot.skuCode || undefined,
          skuName: snapshot.skuName || undefined,
          quantity: snapshot.quantity || 1,
          amount: Number(snapshot.amount),
          remark: "来自本地缓存数据（同步时间: " + snapshot.syncTime.toLocaleString() + "）",
        };
      }
    } catch (dbErr) {
      console.error("读取快照降级数据出错:", dbErr);
    }

    return null;
  }

  // 校验 SKU 归属关系
  public static async validateSku(waybillId: string, skuCode: string, origin?: string): Promise<boolean> {
    const baseUrl = origin || this.getBaseUrl();
    const url = `${baseUrl}/api/v2/mock/waybills/validate-sku`;
    
    const requestUuid = uuidv4();
    const startTime = Date.now();
    let success = false;
    let responseText = "";
    
    let retries = 1;
    let isValid = false;

    while (retries >= 0) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer v3_to_v2_secure_token_123456",
            "x-retry-uuid": requestUuid,
          },
          body: JSON.stringify({ waybillId, skuCode }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        responseText = await response.text();
        
        if (response.ok) {
          const json = JSON.parse(responseText);
          if (json.success) {
            isValid = !!json.isValid;
            success = true;
            break;
          }
        }
        throw new Error(`V2 SKU 校验响应失败 ${response.status}: ${responseText}`);
      } catch (err: any) {
        retries--;
        if (retries >= 0) {
          await new Promise(resolve => setTimeout(resolve, 200));
        }
      }
    }

    const latency = Date.now() - startTime;

    // 记录同步日志
    try {
      await prisma.apiSyncLog.create({
        data: {
          requestId: requestUuid,
          apiName: `POST /api/v2/mock/waybills/validate-sku`,
          requestParams: JSON.stringify({ waybillId, skuCode, requestUuid }),
          responseContent: responseText.slice(0, 1000) || "无返回",
          success,
          latency,
        }
      });
    } catch (logErr) {
      console.error("写入同步日志失败:", logErr);
    }

    if (success) {
      return isValid;
    }

    // 降级处理：V2 挂了，通过本地 V2 数据库表的备份查询来进行降级校验
    try {
      const originalWaybill = await prisma.waybill.findFirst({
        where: { id: waybillId, skuCode: skuCode }
      });
      return !!originalWaybill;
    } catch (dbErr) {
      console.error("本地 SKU 校验降级出错:", dbErr);
    }

    return false;
  }
}
