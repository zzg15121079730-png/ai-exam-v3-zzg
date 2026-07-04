"use client";

import React, { useState, useEffect } from "react";
import { Card, Table, Tag, Form, Input, Button, Select, Space, Row, Col, Typography, message, Modal, Empty, Alert } from "antd";
import { AlertOutlined, PlusOutlined, SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { EXCEPTION_TYPES } from "@/utils/stateMachine";

const { Option } = Select;
const { Text } = Typography;

export default function TicketList() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>({ role: "OPERATOR", username: "" });
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  
  // 筛选状态
  const [searchWb, setSearchWb] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterType, setFilterType] = useState("");

  // 新建工单 modal 相关
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  // AI 智能建议相关
  const [aiSuggesting, setAiSuggesting] = useState(false);
  const [aiTip, setAiTip] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      const user = JSON.parse(saved);
      setCurrentUser(user);
    }
    // 延迟以确保 localstorage 读取完成
    setTimeout(() => {
      fetchTickets(1);
    }, 50);
  }, []);

  const fetchTickets = async (p = 1) => {
    setLoading(true);
    try {
      const saved = localStorage.getItem("v3-demo-user");
      const user = saved ? JSON.parse(saved) : { role: "OPERATOR", org: "" };

      const params = new URLSearchParams({
        page: String(p),
        waybillId: searchWb,
        status: filterStatus,
        type: filterType,
        role: user.role,
        org: user.org || "",
      });
      const res = await fetch(`/api/tickets?${params.toString()}`);
      const json = await res.json();
      if (res.ok && json.success) {
        setTickets(json.items || []);
        setTotal(json.total || 0);
        setPage(json.page || 1);
      }
    } catch (e) {
      message.error("获取工单列表失败");
    } finally {
      setLoading(false);
    }
  };

  const handleAiSuggest = async () => {
    const desc = form.getFieldValue("description");
    if (!desc) {
      message.warning("请先填写异常描述文本，大模型将根据文字推荐子类型！");
      return;
    }
    setAiSuggesting(true);
    setAiTip("");
    try {
      const res = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: desc })
      });
      const json = await res.json();
      if (res.ok && json.success && json.suggestion) {
        const { type, severity, reason } = json.suggestion;
        form.setFieldsValue({ type });
        setAiTip(`🤖 AI 智能判定类型：${(EXCEPTION_TYPES as any)[type]?.label || type}，预估严重度: ${severity} (分析原因: ${reason}) 【${json.label}】`);
      } else {
        message.error("AI 智能分析推荐失败");
      }
    } catch (e) {
      message.error("请求大模型失败");
    } finally {
      setAiSuggesting(false);
    }
  };

  const handleCreateTicket = async (values: any) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          submitter: currentUser.username || "操作员",
          role: currentUser.role,
          org: currentUser.org || "",
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        message.success(json.message || "异常工单上报成功！");
        setCreateModalOpen(false);
        form.resetFields();
        setAiTip("");
        fetchTickets(1);
      } else {
        message.error(json.error || "异常工单上报失败");
      }
    } catch (e: any) {
      message.error("上报异常出错：" + e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSearchWb("");
    setFilterStatus("");
    setFilterType("");
    // 延迟以确保 state 同步后再触发 fetch
    setTimeout(() => {
      setTickets([]);
      setTotal(0);
      setPage(1);
      fetchTickets(1);
    }, 10);
  };

  const columns = [
    {
      title: "工单 ID",
      dataIndex: "id",
      key: "id",
      width: 140,
      render: (text: string) => <a onClick={() => router.push(`/tickets/${text}`)}>{text.slice(0, 8)}...</a>
    },
    {
      title: "关联运单号",
      dataIndex: "waybillId",
      key: "waybillId",
      width: 180,
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
      title: "工单来源",
      dataIndex: "source",
      key: "source",
      width: 130,
      render: (text: string) => text === "SCAN_TRIGGER" ? <Tag color="cyan">扫描品控触发</Tag> : <Tag color="purple">手工上报</Tag>
    },
    {
      title: "异常类型",
      dataIndex: "type",
      key: "type",
      width: 120,
      render: (text: string) => {
        const item = (EXCEPTION_TYPES as any)[text];
        return <span style={{ fontWeight: 500 }}>{item?.label || text}</span>;
      }
    },
    {
      title: "运单金额",
      dataIndex: ["waybill", "amount"],
      key: "amount",
      width: 100,
      render: (val: any) => val ? `¥${Number(val).toFixed(2)}` : "¥0.00",
    },
    {
      title: "工单状态",
      dataIndex: "status",
      key: "status",
      width: 120,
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
          PENDING_APPROVAL: "待重新提交",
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
      width: 120,
    },
    {
      title: "上报时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 160,
      render: (text: string) => new Date(text).toLocaleString("zh-CN")
    },
    {
      title: "操作",
      key: "action",
      width: 80,
      fixed: "right" as const,
      render: (_: any, record: any) => (
        <Button size="small" type="link" onClick={() => router.push(`/tickets/${record.id}`)}>
          处理
        </Button>
      )
    }
  ];

  return (
    <div style={{ padding: "28px 40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#16232b" }}>📋 物流异常与品控工单池</h2>
          <span style={{ fontSize: 13, color: "#86909c" }}>展示并过滤所有在途物流异常和仓库拦截工单，并可在此发起新物流异常工单</span>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => setCreateModalOpen(true)}
          style={{ background: "linear-gradient(90deg, #0fc6c2 0%, #08979c 100%)", borderColor: "#0fc6c2", height: 38 }}
        >
          手工上报物流异常
        </Button>
      </div>

      {/* 筛选面板 */}
      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
        <Space size="middle" wrap style={{ width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>关联运单:</span>
            <Input 
              placeholder="输入运单号..." 
              value={searchWb}
              onChange={e => setSearchWb(e.target.value)}
              style={{ width: 180 }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>工单状态:</span>
            <Select 
              value={filterStatus} 
              onChange={setFilterStatus} 
              style={{ width: 140 }}
              placeholder="选择状态"
            >
              <Option value="">全部</Option>
              <Option value="PENDING_APPROVAL">待重提 (驳回)</Option>
              <Option value="APPROVAL_L1">一级审批中</Option>
              <Option value="APPROVAL_L2">二级审批中</Option>
              <Option value="EXECUTING">执行中</Option>
              <Option value="COMPLETED">已结案</Option>
              <Option value="CLOSED">快速放行关闭</Option>
            </Select>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>异常类型:</span>
            <Select 
              value={filterType} 
              onChange={setFilterType} 
              style={{ width: 160 }}
              placeholder="选择类型"
            >
              <Option value="">全部</Option>
              <Option value="LOGISTICS_LOSS">物流：丢件</Option>
              <Option value="LOGISTICS_DAMAGE">物流：破损</Option>
              <Option value="LOGISTICS_REJECT">物流：客户拒收</Option>
              <Option value="LOGISTICS_TIMEOUT">物流：超时未签收</Option>
              <Option value="LOGISTICS_ADDR_ERR">物流：地址错误</Option>
              <Option value="QC_QTY_DIFF">品控：数量不符</Option>
              <Option value="QC_DAMAGE">品控：包装破损</Option>
              <Option value="QC_SPEC_ERR">品控：规格不符</Option>
              <Option value="QC_LABEL_ERR">品控：标签错误</Option>
            </Select>
          </div>

          <Button type="primary" icon={<SearchOutlined />} onClick={() => fetchTickets(1)} style={{ backgroundColor: "#0fc6c2", borderColor: "#0fc6c2" }}>
            搜索
          </Button>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>
            重置
          </Button>
        </Space>
      </Card>

      {/* 表格面板 */}
      <Card bordered={false} style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
        <Table
          columns={columns}
          dataSource={tickets.map(item => ({ ...item, key: item.id }))}
          loading={loading}
          scroll={{ x: 1200 }}
          pagination={{
            current: page,
            total: total,
            pageSize: 20,
            onChange: (p) => fetchTickets(p),
            showTotal: (t) => `共 ${t} 条工单`,
          }}
          locale={{ emptyText: <Empty description="暂无符合条件的工单数据" /> }}
        />
      </Card>

      {/* 手工发起异常工单 Modal */}
      <Modal
        title="📤 发起在途物流异常上报工单"
        open={createModalOpen}
        onCancel={() => setCreateModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={submitting}
        okText="提交工单"
        cancelText="取消"
      >
        <div style={{ marginBottom: 16 }}>
          <Text type="secondary">上报异常必须绑定已存在的 V2 真实运单。提交后，系统将自动基于运单金额核对审批流分级归属。</Text>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateTicket}
        >
          <Form.Item
            label="关联真实运单号"
            name="waybillId"
            rules={[{ required: true, message: "请输入真实运单号" }]}
            tooltip="只能上报已入库且有效的运单号"
          >
            <Input placeholder="输入 V2 运单 ID (如: wb-xxx)" />
          </Form.Item>

          <Form.Item
            label="异常详情描述"
            name="description"
            rules={[{ required: true, message: "请详细描述具体异常情况" }]}
          >
            <Input.TextArea rows={4} placeholder="请填写破损程度、丢件核查经过或拒收原委等..." />
          </Form.Item>

          <div style={{ marginBottom: 16, textAlign: "right" }}>
            <Button 
              type="dashed" 
              onClick={handleAiSuggest} 
              loading={aiSuggesting}
              style={{ borderColor: "#0fc6c2", color: "#0fc6c2" }}
            >
              🤖 AI 智能建议类型
            </Button>
          </div>

          {aiTip && (
            <Alert 
              message={aiTip} 
              type="info" 
              showIcon 
              style={{ marginBottom: 16, fontSize: 12 }} 
            />
          )}

          <Form.Item
            label="物流异常分类"
            name="type"
            rules={[{ required: true, message: "请选择异常分类" }]}
            tooltip="可根据 AI 建议选择或人工选择进行修改。"
          >
            <Select placeholder="选择异常类型">
              <Option value="LOGISTICS_LOSS">物流丢件（需赔付客户并在库存内重新发货）</Option>
              <Option value="LOGISTICS_DAMAGE">物流破损（需折损赔付客户并在库存退货）</Option>
              <Option value="LOGISTICS_REJECT">客户拒收（直接做原单退货入库，无理赔）</Option>
              <Option value="LOGISTICS_TIMEOUT">时效超时未签收（核查跟进）</Option>
              <Option value="LOGISTICS_ADDR_ERR">收货地址错误（拦截重寄，不产生赔付）</Option>
              <Option value="QC_QTY_DIFF">品控：数量不符（仓储拦截）</Option>
              <Option value="QC_DAMAGE">品控：包装破损（仓储拦截）</Option>
              <Option value="QC_SPEC_ERR">品控：规格不符（仓储拦截）</Option>
              <Option value="QC_LABEL_ERR">品控：标签错误（仓储拦截）</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
