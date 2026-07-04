"use client";

import React, { useState, useEffect } from "react";
import { Card, Table, Switch, Row, Col, Progress, Typography, Space, Badge, Alert, message, Button } from "antd";
import { MonitorOutlined, DatabaseOutlined, SyncOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

export default function SyncMonitor() {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [successRate, setSuccessRate] = useState(100);

  // V2 系统是否在线
  const [v2Online, setV2Online] = useState(true);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    fetchLogs(1);
    fetchV2Status();
  }, []);

  const fetchLogs = async (p = 1) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sync-logs?page=${p}&pageSize=15`);
      const json = await res.json();
      if (res.ok && json.success) {
        setLogs(json.items || []);
        setTotal(json.total || 0);
        setPage(json.page || 1);
        setSuccessRate(json.successRate !== undefined ? json.successRate : 100);
      }
    } catch (e) {
      message.error("获取同步日志失败");
    } finally {
      setLoading(false);
    }
  };

  const fetchV2Status = async () => {
    try {
      const res = await fetch("/api/v2/mock/toggle");
      const json = await res.json();
      if (res.ok && json.success) {
        setV2Online(json.v2Online);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleV2 = async (checked: boolean) => {
    setToggling(true);
    try {
      const res = await fetch("/api/v2/mock/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ v2Online: checked })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setV2Online(json.v2Online);
        if (checked) {
          message.success("V2 系统 HTTP API 已恢复在线！");
        } else {
          message.warning("V2 系统已注入故障 (模拟下线)。现在所有向 V2 发起的新请求将返回 503 报错，触发 V3 本地快照降级策略！");
        }
      }
    } catch (e) {
      message.error("切换状态失败");
    } finally {
      setToggling(false);
    }
  };

  const columns = [
    {
      title: "Request ID (调用链追踪)",
      dataIndex: "requestId",
      key: "requestId",
      width: 220,
      render: (text: string) => text ? <code style={{ fontSize: 11, color: "#fa8c16" }}>{text}</code> : <span style={{ color: "#bfbfbf" }}>本地历史/系统预填充</span>
    },
    {
      title: "同步时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 160,
      render: (text: string) => new Date(text).toLocaleString("zh-CN")
    },
    {
      title: "调用的 API 端点",
      dataIndex: "apiName",
      key: "apiName",
      width: 260,
      render: (text: string) => <code style={{ color: "#c41d7f" }}>{text}</code>
    },
    {
      title: "请求参数",
      dataIndex: "requestParams",
      key: "requestParams",
      ellipsis: true,
      width: 180,
      render: (text: string) => <span style={{ fontFamily: "monospace", fontSize: 11 }}>{text}</span>
    },
    {
      title: "调用响应摘要",
      dataIndex: "responseContent",
      key: "responseContent",
      ellipsis: true,
      width: 240,
      render: (text: string) => <span style={{ fontFamily: "monospace", fontSize: 11 }}>{text}</span>
    },
    {
      title: "延迟 (ms)",
      dataIndex: "latency",
      key: "latency",
      width: 90,
      align: "right" as const,
      render: (val: number) => `${val}ms`
    },
    {
      title: "结果",
      dataIndex: "success",
      key: "success",
      width: 80,
      render: (success: boolean) => (
        <Badge status={success ? "success" : "error"} text={success ? "成功" : "失败"} />
      )
    }
  ];

  return (
    <div style={{ padding: "28px 40px" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#16232b" }}>🔌 跨系统 HTTP 同步与故障仿真看板</h2>
        <span style={{ fontSize: 13, color: "#86909c" }}>监控 V3 异常系统调用 V2 的接口成功率，并可手动模拟故障以验证本地快照缓存降级设计。</span>
      </div>

      <Row gutter={20} style={{ marginBottom: 24 }}>
        {/* V2 仿真状态控制 */}
        <Col xs={24} md={10}>
          <Card 
            title={<span><DatabaseOutlined style={{ color: "#0fc6c2", marginRight: 8 }} />V2 系统故障仿真器 (Fault Injection)</span>} 
            bordered={false} 
            style={{ borderRadius: 12, height: "100%", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <div style={{ padding: "10px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <span style={{ fontWeight: "bold", fontSize: 15, display: "block" }}>
                    V2 系统 HTTP 接口在线状态
                  </span>
                  <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                    关闭后，向 V2 发起的所有 HTTP 请求均直接返回 503 错误。
                  </span>
                </div>
                <Switch
                  checkedChildren="在线"
                  unCheckedChildren="故障下线"
                  checked={v2Online}
                  loading={toggling}
                  onChange={handleToggleV2}
                  style={{ backgroundColor: v2Online ? "#52c41a" : "#ff4d4f" }}
                />
              </div>

              {v2Online ? (
                <Alert 
                  message="系统健康状态：正常" 
                  description="当前 V3 与 V2 系统保持畅通连接。所有上报和扫描均会实时校验运单并同步本地快照。"
                  type="success" 
                  showIcon 
                  style={{ borderRadius: 8 }}
                />
              ) : (
                <Alert 
                  message="系统仿真状态：降级运行中" 
                  description="V2 接口已被屏蔽。当前发起运单上报或扫描判定，系统将激活 [离线只读快照降级策略]，允许读取历史快照数据进行流程继续，并在页面显著标识新鲜度。"
                  type="warning" 
                  showIcon 
                  style={{ borderRadius: 8 }}
                />
              )}
            </div>
          </Card>
        </Col>

        {/* API 成功率仪表盘 */}
        <Col xs={24} md={14}>
          <Card 
            title={<span><MonitorOutlined style={{ color: "#0fc6c2", marginRight: 8 }} />接口指标监控</span>} 
            bordered={false} 
            style={{ borderRadius: 12, height: "100%", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <Row align="middle" justify="center" style={{ height: "100%" }}>
              <Col span={8} style={{ textAlign: "center" }}>
                <Progress 
                  type="circle" 
                  percent={successRate} 
                  strokeColor={{ "0%": "#ff4d4f", "100%": "#52c41a" }} 
                  width={110} 
                />
                <div style={{ marginTop: 10, fontWeight: "bold", fontSize: 13 }}>最近100次调用成功率</div>
              </Col>
              <Col span={16}>
                <div style={{ paddingLeft: 20 }}>
                  <Text strong>接口容错与设计规范：</Text>
                  <Paragraph style={{ fontSize: 12, color: "#8c8c8c", marginTop: 8, lineHeight: 1.6 }}>
                    1. **超时限制**：V3 对 V2 所有请求设定最大 `3000ms` 的超时，超时强熔断。<br />
                    2. **重试机制**：网络瞬断引发的失败，将自动携带 `x-retry-uuid` 重试 1 次，以确保对账和入库的幂等。<br />
                    3. **日志追踪**：所有接口的请求入参、应答耗时均记录在 `ApiSyncLog` 关系表中，确保跨系统差异数据可反查。
                  </Paragraph>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      {/* 同步日志表格 */}
      <Card 
        title="🔌 系统接口同步审计流水" 
        bordered={false} 
        style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
        extra={
          <Space>
            <Button size="small" icon={<ReloadOutlined />} onClick={() => fetchLogs(1)}>
              刷新审计日志
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={logs.map(l => ({ ...l, key: l.id }))}
          loading={loading}
          pagination={{
            current: page,
            total: total,
            pageSize: 15,
            onChange: (p) => fetchLogs(p),
            showTotal: (t) => `共 ${t} 条同步流水记录`
          }}
          size="middle"
        />
      </Card>
    </div>
  );
}
