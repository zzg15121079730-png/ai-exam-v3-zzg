"use client";

import React, { useState, useEffect } from "react";
import { Card, Table, Tag, Button, Row, Col, Form, Input, InputNumber, Switch, Space, Tabs, Select, Typography, message, Modal, Empty, Alert } from "antd";
import { AuditOutlined, SettingOutlined, CheckOutlined, EditOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { EXCEPTION_TYPES } from "@/utils/stateMachine";

const { TabPane } = Tabs;
const { Title, Text } = Typography;

export default function ApprovalConsole() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>({ role: "OPERATOR", username: "" });
  const [loading, setLoading] = useState(false);
  
  // 待处理审批工单数据
  const [pendingTickets, setPendingTickets] = useState<any[]>([]);
  
  // 规则与系统配置数据
  const [sysConfig, setSysConfig] = useState<any>({
    l1MaxAmount: 500,
    approvalTimeoutMs: 86400000,
    qcHoldTimeoutMs: 7200000,
    resubmitLimit: 3
  });
  const [qcRules, setQcRules] = useState<any[]>([]);

  // 规则编辑 modal
  const [editRuleOpen, setEditRuleOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [ruleForm] = Form.useForm();
  const [savingRule, setSavingRule] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    fetchPendingApprovals();
    fetchRulesAndConfig();
  }, []);

  const fetchPendingApprovals = async () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem("v3-demo-user");
      const user = saved ? JSON.parse(saved) : { role: "OPERATOR", org: "" };

      // 获取所有工单并过滤当前角色需要审阅的
      const params = new URLSearchParams({
        pageSize: "1000",
        role: user.role,
        org: user.org || ""
      });
      const res = await fetch(`/api/tickets?${params.toString()}`);
      const json = await res.json();
      if (res.ok && json.success) {
        let filtered = json.items || [];
        // 根据审批角色过滤待办
        if (user.role === "APPROVER_L1") {
          filtered = filtered.filter((t: any) => t.status === "APPROVAL_L1");
        } else if (user.role === "APPROVER_L2") {
          filtered = filtered.filter((t: any) => t.status === "APPROVAL_L2");
        } else if (user.role === "QC_LEADER" || user.role === "ADMIN") {
          // L1 & L2 皆可处理
          filtered = filtered.filter((t: any) => t.status === "APPROVAL_L1" || t.status === "APPROVAL_L2");
        } else {
          // 操作员看到零条待办
          filtered = [];
        }

        setPendingTickets(filtered);
      }
    } catch (e) {
      message.error("获取审批列表失败");
    } finally {
      setLoading(false);
    }
  };

  const fetchRulesAndConfig = async () => {
    try {
      const res = await fetch("/api/rules");
      const json = await res.json();
      if (res.ok && json.success) {
        setSysConfig(json.config);
        setQcRules(json.rules);
      }
    } catch (e) {
      message.error("获取系统配置失败");
    }
  };

  // 保存审批大厅参数
  const handleSaveConfig = async (values: any) => {
    setSavingConfig(true);
    try {
      // 转换小时为毫秒
      const configData = {
        l1MaxAmount: Number(values.l1MaxAmount),
        approvalTimeoutMs: Number(values.approvalTimeoutHours) * 60 * 60 * 1000,
        qcHoldTimeoutMs: Number(values.qcHoldTimeoutHours) * 60 * 60 * 1000,
        resubmitLimit: Number(values.resubmitLimit)
      };

      const res = await fetch("/api/rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "CONFIG", configData })
      });
      if (res.ok) {
        message.success("系统参数保存成功！新的金额分级和超时时限已生效。");
        fetchRulesAndConfig();
      } else {
        message.error("保存失败");
      }
    } catch (e: any) {
      message.error("保存出错：" + e.message);
    } finally {
      setSavingConfig(false);
    }
  };

  // 更新品控拦截规则
  const handleEditRuleClick = (rule: any) => {
    setEditingRule(rule);
    const threshold = JSON.parse(rule.threshold);
    ruleForm.setFieldsValue({
      severity: rule.severity,
      initApprovalLevel: rule.initApprovalLevel,
      // 解压不同规则的阈值
      minQtyDiff: threshold.minQtyDiff,
      minDamageLevel: threshold.minDamageLevel,
      specMatch: threshold.specMatch
    });
    setEditRuleOpen(true);
  };

  const handleSaveRule = async (values: any) => {
    setSavingRule(true);
    try {
      let threshold: any = {};
      if (editingRule.conditionType === "QTY_DIFF") {
        threshold = { minQtyDiff: Number(values.minQtyDiff) };
      } else if (editingRule.conditionType === "DAMAGE") {
        threshold = { minDamageLevel: Number(values.minDamageLevel) };
      } else if (editingRule.conditionType === "SPEC") {
        threshold = { specMatch: false }; // 硬核不符
      }

      const res = await fetch("/api/rules", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "RULE",
          ruleId: editingRule.id,
          severity: values.severity,
          initApprovalLevel: values.initApprovalLevel,
          threshold
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        message.success(json.message);
        setEditRuleOpen(false);
        fetchRulesAndConfig();
      } else {
        message.error(json.error || "规则更新失败");
      }
    } catch (e: any) {
      message.error("保存规则出错：" + e.message);
    } finally {
      setSavingRule(false);
    }
  };

  const pendingColumns = [
    {
      title: "工单 ID",
      dataIndex: "id",
      key: "id",
      render: (text: string) => <a onClick={() => router.push(`/tickets/${text}`)}>{text.slice(0, 8)}...</a>
    },
    {
      title: "关联运单号",
      dataIndex: "waybillId",
      key: "waybillId",
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      render: (text: string) => {
        const item = (EXCEPTION_TYPES as any)[text];
        return <span style={{ fontWeight: 500 }}>{item?.label || text}</span>;
      }
    },
    {
      title: "运单金额",
      dataIndex: ["waybill", "amount"],
      key: "amount",
      render: (val: any) => val ? `¥${Number(val).toFixed(2)}` : "¥0.00",
    },
    {
      title: "状态 / 阶段",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "APPROVAL_L2" ? "error" : "processing"}>
          {status === "APPROVAL_L2" ? "二级审批中 (L2)" : "一级审批中 (L1)"}
        </Tag>
      )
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
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: any) => {
        const isSelf = record.submitter === currentUser.username;
        return (
          <Button 
            size="small" 
            type="primary" 
            disabled={isSelf} // 回避原则置灰
            onClick={() => router.push(`/tickets/${record.id}`)}
            style={{ backgroundColor: isSelf ? undefined : "#0fc6c2", borderColor: isSelf ? undefined : "#0fc6c2" }}
          >
            {isSelf ? "合规回避" : "审核"}
          </Button>
        );
      }
    }
  ];

  const ruleColumns = [
    { title: "规则名称", dataIndex: "ruleName", key: "ruleName", width: 140 },
    { 
      title: "检测分类", 
      dataIndex: "conditionType", 
      key: "conditionType",
      render: (text: string) => {
        const maps: Record<string, string> = { QTY_DIFF: "数量差异", DAMAGE: "物理破损", SPEC: "规格偏差" };
        return maps[text] || text;
      }
    },
    { 
      title: "拦截判定阈值条件", 
      dataIndex: "threshold", 
      key: "threshold",
      render: (text: string, record: any) => {
        const threshold = JSON.parse(text);
        if (record.conditionType === "QTY_DIFF") {
          return `实发少发量 >= ${threshold.minQtyDiff || 1} 件`;
        } else if (record.conditionType === "DAMAGE") {
          return `包装破损级别 >= ${threshold.minDamageLevel || 2} 级`;
        } else if (record.conditionType === "SPEC") {
          return "SKU 规格说明与运单标示不匹配";
        }
        return text;
      }
    },
    { 
      title: "严重度", 
      dataIndex: "severity", 
      key: "severity",
      render: (text: string) => (
        <Tag color={text === "HIGH" ? "red" : text === "MEDIUM" ? "orange" : "blue"}>{text}</Tag>
      )
    },
    { title: "预警初始审批级", dataIndex: "initApprovalLevel", key: "initApprovalLevel", render: (lvl: number) => `L${lvl}级审批` },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: any) => (
        <Button 
          size="small" 
          icon={<EditOutlined />} 
          disabled={currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2"}
          onClick={() => handleEditRuleClick(record)}
        >
          调整
        </Button>
      )
    }
  ];

  return (
    <div style={{ padding: "28px 40px" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#16232b" }}>⚖️ 审批与策略控制大厅</h2>
        <span style={{ fontSize: 13, color: "#86909c" }}>网点与财务主管在此行使工单审核裁决权，并可动态微调系统分级阈值与品控策略。</span>
      </div>

      <Tabs defaultActiveKey="1" style={{ background: "#fff", padding: "16px 28px", borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
        {/* 选项卡 1：待办审批列表 */}
        <TabPane tab={<span><AuditOutlined />待处理审批工单 ({pendingTickets.length})</span>} key="1">
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary">
              当前展示符合你目前登录角色 <strong>「{currentUser.username} ({currentUser.role})」</strong> 待处理层级范围内的异常工单。
            </Text>
          </div>
          <Table
            columns={pendingColumns}
            dataSource={pendingTickets.map(t => ({ ...t, key: t.id }))}
            loading={loading}
            locale={{ emptyText: <Empty description="太棒了！当前待办审批工单已清零。" /> }}
          />
        </TabPane>

        {/* 选项卡 2：规则策略与全局参数调整 (仅限 ADMIN/L2 操作) */}
        <TabPane tab={<span><SettingOutlined />系统拦截规则与分级策略</span>} key="2">
          {currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2" && (
            <Alert 
              message="只读模式" 
              description="当前角色无修改规则和分级配置权限。策略参数目前仅向“系统管理员(ADMIN)”和“财务主管(L2)”开放写操作权限。"
              type="info" 
              showIcon 
              style={{ marginBottom: 20 }}
            />
          )}

          <Row gutter={24}>
            {/* 系统通用参数配置 */}
            <Col xs={24} md={10}>
              <Card title="⚙️ 分级审批与超时配置" size="small" style={{ borderRadius: 8, height: "100%" }}>
                <Form
                  layout="vertical"
                  onFinish={handleSaveConfig}
                  initialValues={{
                    l1MaxAmount: sysConfig.l1MaxAmount,
                    approvalTimeoutHours: sysConfig.approvalTimeoutMs / (60 * 60 * 1000),
                    qcHoldTimeoutHours: sysConfig.qcHoldTimeoutMs / (60 * 60 * 1000),
                    resubmitLimit: sysConfig.resubmitLimit
                  }}
                >
                  <Form.Item
                    label="一级审批最大货值阈值 (元)"
                    name="l1MaxAmount"
                    tooltip="运单总金额低于此货值由一级网点审核，大于等于此金额直接进入二级财务审批。"
                  >
                    <InputNumber style={{ width: "100%" }} min={0} disabled={currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2"} />
                  </Form.Item>

                  <Form.Item
                    label="审批人时效超时限制 (小时)"
                    name="approvalTimeoutHours"
                    tooltip="一二级审批时限，超时将引发自动升级或驳回动作。"
                  >
                    <InputNumber style={{ width: "100%" }} min={1} disabled={currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2"} />
                  </Form.Item>

                  <Form.Item
                    label="品控拦截暂扣超时时限 (小时)"
                    name="qcHoldTimeoutHours"
                    tooltip="货物暂扣于仓储的超时上限。压仓成本高，应远短于审批超时。超时将强制送审二级。"
                  >
                    <InputNumber style={{ width: "100%" }} min={1} disabled={currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2"} />
                  </Form.Item>

                  <Form.Item
                    label="工单重提提交次数上限 (次)"
                    name="resubmitLimit"
                    tooltip="工单被拒绝驳回后最大允许再次提交的次数，防止反复提报漏洞。"
                  >
                    <InputNumber style={{ width: "100%" }} min={1} disabled={currentUser.role !== "ADMIN" && currentUser.role !== "APPROVER_L2"} />
                  </Form.Item>

                  {/* 只有具备权限时展示保存按钮 */}
                  {(currentUser.role === "ADMIN" || currentUser.role === "APPROVER_L2") && (
                    <Form.Item style={{ margin: 0 }}>
                      <Button type="primary" htmlType="submit" loading={savingConfig} block style={{ backgroundColor: "#0fc6c2", borderColor: "#0fc6c2" }}>
                        保存大厅参数配置
                      </Button>
                    </Form.Item>
                  )}
                </Form>
              </Card>
            </Col>

            {/* 品控具体规则列表 */}
            <Col xs={24} md={14}>
              <Card title="🛡️ 扫描品控检测拦截规则" size="small" style={{ borderRadius: 8 }}>
                <Table
                  columns={ruleColumns}
                  dataSource={qcRules.map(r => ({ ...r, key: r.id }))}
                  pagination={false}
                  size="small"
                />
              </Card>
            </Col>
          </Row>
        </TabPane>
      </Tabs>

      {/* 规则阈值编辑 Modal */}
      {editingRule && (
        <Modal
          title={`微调品控规则：${editingRule.ruleName}`}
          open={editRuleOpen}
          onCancel={() => setEditRuleOpen(false)}
          onOk={() => ruleForm.submit()}
          confirmLoading={savingRule}
          okText="确认保存"
          cancelText="取消"
        >
          <Form form={ruleForm} layout="vertical" onFinish={handleSaveRule}>
            {/* 数量异常编辑 */}
            {editingRule.conditionType === "QTY_DIFF" && (
              <Form.Item label="实发少发差异数判定阈值 (件)" name="minQtyDiff" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
            )}

            {/* 破损异常编辑 */}
            {editingRule.conditionType === "DAMAGE" && (
              <Form.Item label="包装物理破损严重程度起算等级" name="minDamageLevel" rules={[{ required: true }]}>
                <Select style={{ width: "100%" }} options={[
                  { value: 2, label: "2级 (轻微破损)" },
                  { value: 3, label: "3级 (中度破损)" },
                  { value: 4, label: "4级 (严重破损)" }
                ]} />
              </Form.Item>
            )}

            {/* 规格异常说明 */}
            {editingRule.conditionType === "SPEC" && (
              <Alert message="规格不符规则无自定义阈值" description="只要系统匹配出的规格不一致，将一律拦截暂扣。" type="info" style={{ marginBottom: 16 }} />
            )}

            <Form.Item label="拦截预警严重程度级别" name="severity" rules={[{ required: true }]}>
              <Select style={{ width: "100%" }} options={[
                { value: "LOW", label: "LOW (低度预警)" },
                { value: "MEDIUM", label: "MEDIUM (中度拦截)" },
                { value: "HIGH", label: "HIGH (严重告警)" }
              ]} />
            </Form.Item>

            <Form.Item label="默认初始流转审批层级" name="initApprovalLevel" rules={[{ required: true }]}>
              <Select style={{ width: "100%" }} options={[
                { value: 1, label: "L1 一级网点主管审批" },
                { value: 2, label: "L2 二级总部财务审批" }
              ]} />
            </Form.Item>
          </Form>
        </Modal>
      )}
    </div>
  );
}
