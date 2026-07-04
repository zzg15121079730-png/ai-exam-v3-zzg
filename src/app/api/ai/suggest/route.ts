import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    if (!text) {
      return NextResponse.json({ success: false, error: "缺少待分类文本描述" }, { status: 400 });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    
    // 高精度本地规则启发式作为备用（防止外部 API 不可用时页面卡死崩溃）
    let suggestion = {
      type: "LOGISTICS_LOSS",
      severity: "LOW",
      reason: "匹配基础关键词进行本地预分类"
    };

    const lower = text.toLowerCase();
    if (lower.includes("少发") || lower.includes("漏发") || lower.includes("少件") || lower.includes("没发够") || lower.includes("不够数")) {
      suggestion = {
        type: "QC_QTY_DIFF",
        severity: "HIGH",
        reason: "命中了少发漏发关键词，建议按品控数量不符处理。"
      };
    } else if (lower.includes("破损") || lower.includes("破裂") || lower.includes("刮花") || lower.includes("摔碎") || lower.includes("磨损")) {
      suggestion = {
        type: "QC_DAMAGE",
        severity: "MEDIUM",
        reason: "命中了包装受损或破碎关键词，建议按品控包装破损处理。"
      };
    } else if (lower.includes("规格") || lower.includes("不符") || lower.includes("型号错误") || lower.includes("不对色") || lower.includes("尺码")) {
      suggestion = {
        type: "QC_SPEC_ERR",
        severity: "LOW",
        reason: "命中了型号规格不匹配关键词，建议按品控规格偏差处理。"
      };
    } else if (lower.includes("丢件") || lower.includes("不见了") || lower.includes("查无此") || lower.includes("丢失")) {
      suggestion = {
        type: "LOGISTICS_LOSS",
        severity: "HIGH",
        reason: "检测到包裹在途丢失特征，建议按物流丢件上报。"
      };
    } else if (lower.includes("超时") || lower.includes("太慢") || lower.includes("没派送") || lower.includes("滞留")) {
      suggestion = {
        type: "LOGISTICS_TIMEOUT",
        severity: "LOW",
        reason: "检测到派送时效超时问题，建议按时效超时上报。"
      };
    }

    // 如果环境变量里存在 DeepSeek Key，尝试调用大模型推荐
    if (apiKey) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 秒硬超时

        const response = await fetch("https://api.deepseek.com/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "deepseek-chat",
            messages: [
              {
                role: "system",
                content: `你是一个智能物流与仓储品控异常匹配专家。请根据操作人描述的文字异常，从以下列表中选择最合适的推荐分类和严重级别。
可选类型：
- LOGISTICS_LOSS: 物流丢件
- LOGISTICS_DAMAGE: 物流破损
- LOGISTICS_REJECT: 客户拒收
- LOGISTICS_TIMEOUT: 物流超时
- LOGISTICS_ADDR_ERR: 地址错误
- QC_QTY_DIFF: 品控少件
- QC_DAMAGE: 品控包装破损
- QC_SPEC_ERR: 品控规格不符
- QC_LABEL_ERR: 品控标签错误

可选严重级别：
- LOW: 低度预警
- MEDIUM: 中度拦截
- HIGH: 严重告警

请严格返回以下格式的 JSON，不要有任何 Markdown 代码框或多余说明：
{"type": "QC_QTY_DIFF", "severity": "HIGH", "reason": "分析原因描述"}`
              },
              {
                role: "user",
                content: text
              }
            ],
            temperature: 0.1,
            response_format: { type: "json_object" }
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        if (response.ok) {
          const resJson = await response.json();
          const content = resJson.choices[0].message.content;
          const parsed = JSON.parse(content);
          if (parsed.type && parsed.severity) {
            suggestion = parsed;
          }
        }
      } catch (err: any) {
        console.warn("LLM API suggest failed, using heuristic fallback:", err.message);
      }
    }

    return NextResponse.json({
      success: true,
      suggestion,
      label: "AI 建议，需人工确认"
    });

  } catch (error: any) {
    console.error("AI suggest API error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
