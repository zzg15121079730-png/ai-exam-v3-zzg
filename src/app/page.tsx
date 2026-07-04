"use client";

import React, { useState, useEffect } from "react";
import { Row, Col, Card, Statistic, Table, Tag, Space, Button, Progress, message, Tooltip, Empty, Badge } from "antd";
import {
  SyncOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  HistoryOutlined,
  ArrowUpOutlined,
  LoadingOutlined
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalWaybills: 0,
    holdCount: 0,
    pendingApproval: 0,
    customerPayout: 0,
    supplierRecovery: 0,
    completedTickets: 0
  });
  const [recentTickets, setRecentTickets] = useState<any[]>([]);
  const [runningCron, setRunningCron] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>({ role: "OPERATOR", username: "" });

  useEffect(() => {
    // 读取当前角色
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem("v3-demo-user");
      const user = saved ? JSON.parse(saved) : { role: "OPERATOR", org: "" };

      // 1. 获取工单数据计算统计指标（lean=true 避免加载每条工单的 scanRecords，大幅优化性能）
      const params = new URLSearchParams({
        pageSize: "1000",
        role: user.role,
        org: user.org || "",
        lean: "true",
      });
      const res = await fetch(`/api/tickets?${params.toString()}`);
      const json = await res.json();
      
      const syncRes = await fetch("/api/sync-logs?pageSize=1");
      const syncJson = await syncRes.json();
      
      if (json.success) {
        const tickets = json.items || [];
        
        // 统计各项数据
        let hold = 0;
        let pending = 0;
        let comp = 0;
        let payout = 0;
        let recovery = 0;
        
        tickets.forEach((t: any) => {
          if (t.status === "APPROVAL_L1" || t.status === "APPROVAL_L2") {
            pending++;
          }
          if (t.status === "COMPLETED") {
            comp++;
          }
          // lean 模式使用 _count.scanRecords 来估算暂扣数量
          if (t._count?.scanRecords > 0 && t.type?.startsWith("QC_")) {
            hold++;
          }
          
          // 模拟赔付计算
          const amt = Number(t.waybill?.amount) || 120.00;
          if (t.status === "COMPLETED") {
            if (t.source === "SCAN_TRIGGER") {
              recovery += amt; // 品控向供应商追偿
            } else {
              payout += amt; // 物流赔付客户
            }
          }
        });

        // 默认模拟已导入的运单数 (如果快照表为空，我们使用 mock 历史)
        const totalWb = Math.max(tickets.length + 42, hold + pending + comp + 120);

        setStats({
          totalWaybills: totalWb,
          holdCount: hold,
          pendingApproval: pending,
          customerPayout: payout,
          supplierRecovery: recovery,
          completedTickets: comp
        });

        setRecentTickets(tickets.slice(0, 5)); // 最近 5 条工单
      }
    } catch (e) {
      console.error(e);
      message.error("获取统计数据失败");
    } finally {
      setLoading(false);
    }
  };

  // 手动运行超时守护任务 (Cron)
  const triggerTimeoutCron = async () => {
    setRunningCron(true);
    try {
      const res = await fetch("/api/cron/timeout-check", { method: "POST" });
      const json = await res.json();
      if (res.ok && json.success) {
        if (json.processedCount > 0) {
          message.success(`守护进程扫描完成！自动处理了 ${json.processedCount} 条超时任务：\n${json.details.join(", ")}`, 6);
        } else {
          message.info("守护进程运行成功，暂未发现超时单据。");
        }
        fetchDashboardData();
      } else {
        message.error("运行失败: " + json.error);
      }
    } catch (e) {
      message.error("请求失败，请检查网络");
    } finally {
      setRunningCron(false);
    }
  };

  const columns = [
    {
      title: "工单ID",
      dataIndex: "id",
      key: "id",
      render: (text: string) => <a onClick={() => router.push(`/tickets/${text}`)}>{text.slice(0, 8)}...</a>
    },
    {
      title: "关联运单",
      dataIndex: "waybillId",
      key: "waybillId",
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
      title: "来源",
      dataIndex: "source",
      key: "source",
      render: (text: string) => text === "SCAN_TRIGGER" ? <Tag color="cyan">扫描品控触发</Tag> : <Tag color="purple">手工上报</Tag>
    },
    {
      title: "异常类型",
      dataIndex: "type",
      key: "type",
      render: (text: string) => {
        const map: Record<string, string> = {
          LOGISTICS_LOSS: "丢件",
          LOGISTICS_DAMAGE: "破损",
          LOGISTICS_REJECT: "客户拒收",
          LOGISTICS_TIMEOUT: "超时未签收",
          LOGISTICS_ADDR_ERR: "地址错误",
          QC_QTY_DIFF: "少件",
          QC_DAMAGE: "外观破损",
          QC_SPEC_ERR: "规格不符",
          QC_LABEL_ERR: "标签错误",
          QC_BATCH_ERR: "批次异常"
        };
        return <span style={{ fontWeight: 500 }}>{map[text] || text}</span>;
      }
    },
    {
      title: "金额",
      dataIndex: ["waybill", "amount"],
      key: "amount",
      render: (val: any) => val ? `¥${Number(val).toFixed(2)}` : "¥0.00",
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          PENDING_APPROVAL: "warning",
          APPROVAL_L1: "processing",
          APPROVAL_L2: "error",
          EXECUTING: "cyan",
          COMPLETED: "success",
          CLOSED: "default"
        };
        const textMap: Record<string, string> = {
          PENDING_APPROVAL: "待重提 (被驳回)",
          APPROVAL_L1: "一级审批中",
          APPROVAL_L2: "二级审批中",
          EXECUTING: "执行中",
          COMPLETED: "已结案",
          CLOSED: "快速放行关闭"
        };
        return <Tag color={colorMap[status] || "default"}>{textMap[status] || status}</Tag>;
      }
    },
    {
      title: "上报人",
      dataIndex: "submitter",
      key: "submitter",
    },
    {
      title: "上报时间",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text: string) => new Date(text).toLocaleString("zh-CN")
    }
  ];

  return (
    <div style={{ padding: "28px 40px" }}>
      {/* 顶部标题与快速动作 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#16232b" }}>🌊 运单全流程健康监控大盘</h2>
          <span style={{ fontSize: 13, color: "#86909c" }}>实时分析网点扫描品控结果、物流异常工单的流转轨迹以及赔付对账统计</span>
        </div>
        <Space>
          <Button 
            type="primary" 
            danger
            icon={runningCron ? <LoadingOutlined /> : <HistoryOutlined />}
            onClick={triggerTimeoutCron}
            loading={runningCron}
          >
            ⏰ 手动执行超时守护扫描
          </Button>
          <Button icon={<SyncOutlined />} onClick={fetchDashboardData}>刷新大盘</Button>
        </Space>
      </div>

      {/* 指标统计卡片 */}
      <Row gutter={[20, 20]} style={{ marginBottom: 28 }}>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="运单本地快照总数"
              value={stats.totalWaybills}
              valueStyle={{ color: "#16232b", fontWeight: "bold", fontSize: 28 }}
              prefix={<SyncOutlined style={{ color: "#0fc6c2", fontSize: 20 }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="品控拦截暂扣批次"
              value={stats.holdCount}
              valueStyle={{ color: "#fa541c", fontWeight: "bold", fontSize: 28 }}
              prefix={<AlertOutlined style={{ color: "#fa541c", fontSize: 20 }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="待处理审批工单"
              value={stats.pendingApproval}
              valueStyle={{ color: "#1890ff", fontWeight: "bold", fontSize: 28 }}
              prefix={<LoadingOutlined style={{ color: "#1890ff", fontSize: 20 }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="已归档完成异常"
              value={stats.completedTickets}
              valueStyle={{ color: "#52c41a", fontWeight: "bold", fontSize: 28 }}
              prefix={<CheckCircleOutlined style={{ color: "#52c41a", fontSize: 20 }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="累计赔付客户金额"
              value={stats.customerPayout}
              precision={2}
              valueStyle={{ color: "#cf1322", fontWeight: "bold", fontSize: 26 }}
              prefix={<DollarOutlined style={{ color: "#cf1322", fontSize: 18 }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card bordered={false} hoverable style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
            <Statistic
              title="累计向供应商追偿"
              value={stats.supplierRecovery}
              precision={2}
              valueStyle={{ color: "#096dd9", fontWeight: "bold", fontSize: 26 }}
              prefix={<ArrowUpOutlined style={{ color: "#096dd9", fontSize: 18 }} />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={24}>
        {/* 左侧：财务对账比率与 SVG 直观图 */}
        <Col xs={24} lg={8}>
          <Card 
            title="📊 异常处理财务联动看板" 
            bordered={false} 
            style={{ borderRadius: 12, height: "100%", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <div style={{ padding: "10px 0 20px 0", textAlign: "center" }}>
              <span style={{ fontSize: 13, color: "#86909c", display: "block", marginBottom: 12 }}>
                异常追偿比率 (追偿金额 / 赔付金额)
              </span>
              
              {/* 自定义 SVG 环形对比图 */}
              <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 20px auto" }}>
                <svg width="160" height="160" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="#f0f2f5" strokeWidth="12" />
                  <circle cx="80" cy="80" r="70" fill="none" stroke="#096dd9" strokeWidth="12"
                    strokeDasharray={440}
                    strokeDashoffset={440 - (440 * Math.min(1, stats.supplierRecovery / (stats.customerPayout || 1)))}
                    strokeLinecap="round"
                    transform="rotate(-90 80 80)"
                  />
                </svg>
                <div style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center"
                }}>
                  <span style={{ fontSize: 24, fontWeight: "bold", color: "#096dd9" }}>
                    {stats.customerPayout > 0 ? Math.round((stats.supplierRecovery / stats.customerPayout) * 100) : 100}%
                  </span>
                  <span style={{ fontSize: 11, color: "#86909c", display: "block" }}>追偿对账率</span>
                </div>
              </div>

              <div style={{ textAlign: "left", background: "#f8f9fa", padding: 14, borderRadius: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ color: "#cf1322" }}><Badge status="error" /> 客户货损理赔：</span>
                  <span style={{ fontWeight: "bold" }}>¥{stats.customerPayout.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#096dd9" }}><Badge status="processing" /> 供应商来货追偿：</span>
                  <span style={{ fontWeight: "bold" }}>¥{stats.supplierRecovery.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Divider style={{ margin: "12px 0" }} />
            <div>
              <span style={{ fontSize: 13, fontWeight: "bold", color: "#16232b", display: "block", marginBottom: 8 }}>
                💡 全链路一致性保障状态
              </span>
              <p style={{ fontSize: 12, color: "#86909c", margin: 0, lineHeight: 1.6 }}>
                所有已结案的品控和物流异常，下游库存变更流水及赔付流水皆通过本地数据库原子事务写入，确保 100% 数据一致，审计链路完整闭环。
              </p>
            </div>
          </Card>
        </Col>

        {/* 右侧：最近上报的异常工单列表 */}
        <Col xs={24} lg={16}>
          <Card 
            title="⏱ 最近上报的异常工单速览" 
            bordered={false}
            style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
            extra={<a onClick={() => router.push("/tickets")}>查看全部工单</a>}
          >
            <Table
              columns={columns}
              dataSource={recentTickets.map(item => ({ ...item, key: item.id }))}
              pagination={false}
              loading={loading}
              locale={{ emptyText: <Empty description="当前没有异常工单，请去品控扫描或手工上报异常" /> }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

// 简单的分割线组件
function Divider({ style }: { style?: React.CSSProperties }) {
  return <div style={{ height: "1px", backgroundColor: "#f0f2f5", width: "100%", ...style }} />;
}
