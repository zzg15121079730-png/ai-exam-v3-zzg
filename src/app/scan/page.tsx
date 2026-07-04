"use client";

import React, { useState, useEffect } from "react";
import { Card, Form, Input, Button, Table, Tag, Space, Alert, Typography, Row, Col, Modal, Radio, Select, message } from "antd";
import { ScanOutlined, CheckCircleOutlined, AlertOutlined, UnlockOutlined, UserOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function ScanConsole() {
  const [form] = Form.useForm();
  const [currentUser, setCurrentUser] = useState<any>({ role: "OPERATOR", username: "" });
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  
  // 快速放行相关
  const [releaseModalOpen, setReleaseModalOpen] = useState(false);
  const [releaseReason, setReleaseReason] = useState("");
  const [releasing, setReleasing] = useState(false);

  // 本地会话的扫描流历史 (Session history)
  const [scanHistory, setScanHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  const handleScanSubmit = async (values: any) => {
    setLoading(true);
    setScanResult(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          operator: currentUser.username || "默认扫描员",
          org: currentUser.org || "",
          role: currentUser.role,
        })
      });
      const json = await res.json();
      
      if (res.ok && json.success) {
        setScanResult(json);
        message.success(json.message);
        
        // 追加至历史流
        setScanHistory(prev => [
          {
            key: json.data.scanRecordId || Date.now().toString(),
            waybillId: values.waybillId,
            skuCode: values.skuCode,
            quantity: values.quantity,
            result: json.data.result,
            qcStatus: json.data.qcStatus,
            ticketId: json.data.ticketId,
            scanTime: new Date().toLocaleTimeString(),
          },
          ...prev
        ]);
        
        form.resetFields(["skuCode", "quantity", "remark", "damageLevel", "specMatch"]);
        form.setFieldsValue({ quantity: 1, damageLevel: 1, specMatch: true });
      } else {
        message.error(json.error || "扫描校验失败");
      }
    } catch (e: any) {
      message.error("请求失败：" + e.message);
    } finally {
      setLoading(false);
    }
  };

  // 品控主管快速放行
  const handleQuickRelease = async () => {
    if (!releaseReason) {
      message.error("请填写放行原因！");
      return;
    }

    setReleasing(true);
    try {
      const res = await fetch("/api/scan/quick-release", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketId: scanResult.data.ticketId,
          approver: currentUser.username,
          role: currentUser.role,
          reason: releaseReason
        })
      });
      const json = await res.json();
      
      if (res.ok && json.success) {
        message.success(json.message);
        setReleaseModalOpen(false);
        setReleaseReason("");
        setScanResult(null); // 清空卡片状态
        
        // 更新历史流状态
        setScanHistory(prev => prev.map(item => {
          if (item.ticketId === scanResult.data.ticketId) {
            return { ...item, qcStatus: "RELEASED" };
          }
          return item;
        }));
      } else {
        message.error(json.error || "快速放行失败");
      }
    } catch (e: any) {
      message.error("请求出错：" + e.message);
    } finally {
      setReleasing(false);
    }
  };

  const columns = [
    { title: "扫描时间", dataIndex: "scanTime", key: "scanTime", width: 100 },
    { title: "运单号", dataIndex: "waybillId", key: "waybillId", width: 180 },
    { title: "SKU编码", dataIndex: "skuCode", key: "skuCode", width: 140 },
    { title: "实扫数量", dataIndex: "quantity", key: "quantity", width: 90, align: "center" as const },
    { 
      title: "品控判定", 
      dataIndex: "result", 
      key: "result", 
      width: 100,
      render: (text: string) => text === "PASSED" ? <Tag color="success">通过</Tag> : <Tag color="error">品控拦截</Tag>
    },
    { 
      title: "货物暂扣状态", 
      dataIndex: "qcStatus", 
      key: "qcStatus", 
      width: 120,
      render: (status: string) => {
        const maps: Record<string, { label: string, color: string }> = {
          NONE: { label: "无暂扣", color: "default" },
          HOLD: { label: "🔒 品控暂扣", color: "red" },
          RELEASED: { label: "🔓 快速放行", color: "green" },
          RETURNED: { label: "供应商退仓", color: "orange" }
        };
        const m = maps[status] || { label: status, color: "default" };
        return <Tag color={m.color}>{m.label}</Tag>;
      }
    },
    { 
      title: "关联工单", 
      dataIndex: "ticketId", 
      key: "ticketId",
      render: (text: string) => text ? <a href={`/tickets/${text}`}>{text.slice(0, 8)}...</a> : "-"
    }
  ];

  return (
    <div style={{ padding: "28px 40px" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: "#16232b" }}>🔍 仓库扫描品控检测操作台</h2>
        <span style={{ fontSize: 13, color: "#86909c" }}>仓管人员实扫出库货品条码，规则引擎全自动进行阈值防错校验</span>
      </div>

      <Row gutter={24}>
        {/* 左侧：录入表单 */}
        <Col xs={24} lg={10}>
          <Card 
            title={<span><ScanOutlined style={{ color: "#0fc6c2", marginRight: 8 }} />条码扫描枪物理录入模拟</span>}
            bordered={false}
            style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleScanSubmit}
              initialValues={{ quantity: 1, damageLevel: "1", specMatch: true }}
            >
              <Form.Item
                label="关联 V2 运单号"
                name="waybillId"
                rules={[{ required: true, message: "请输入或扫描运单号" }]}
                tooltip="必须是 V2 数据库中真实导入的运单号（可前往 V2 录单页面复制）"
              >
                <Input placeholder="请扫描或输入 V2 运单 ID (如: wb-xxx)" size="large" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={14}>
                  <Form.Item
                    label="SKU 货品编码"
                    name="skuCode"
                    rules={[{ required: true, message: "请输入SKU条码" }]}
                  >
                    <Input placeholder="请扫描SKU编码" size="large" />
                  </Form.Item>
                </Col>
                <Col span={10}>
                  <Form.Item
                    label="实扫数量"
                    name="quantity"
                    rules={[{ required: true, message: "数量" }]}
                  >
                    <Input type="number" min={1} size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="包装外观破损等级" name="damageLevel">
                <Radio.Group style={{ width: "100%" }}>
                  <Radio.Button value="1" style={{ width: "20%", textAlign: "center" }}>1级 (无)</Radio.Button>
                  <Radio.Button value="2" style={{ width: "20%", textAlign: "center" }}>2级 (轻微)</Radio.Button>
                  <Radio.Button value="3" style={{ width: "20%", textAlign: "center" }}>3级 (中度)</Radio.Button>
                  <Radio.Button value="4" style={{ width: "20%", textAlign: "center" }}>4级 (重度)</Radio.Button>
                  <Radio.Button value="5" style={{ width: "20%", textAlign: "center" }}>5级 (碎裂)</Radio.Button>
                </Radio.Group>
              </Form.Item>

              <Form.Item label="货品规格核对一致" name="specMatch" valuePropName="checked">
                <Radio.Group style={{ width: "100%" }}>
                  <Radio.Button value={true} style={{ width: "50%", textAlign: "center" }}>符合标准</Radio.Button>
                  <Radio.Button value={false} style={{ width: "50%", textAlign: "center" }}>规格不符 (拦截)</Radio.Button>
                </Radio.Group>
              </Form.Item>

              <Form.Item label="扫描异常备注描述" name="remark">
                <Input.TextArea placeholder="少发漏发、破损细节等人工备注" rows={2} />
              </Form.Item>

              <Form.Item style={{ margin: 0 }}>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  size="large" 
                  block
                  loading={loading}
                  style={{ background: "linear-gradient(90deg, #0fc6c2 0%, #08979c 100%)", borderColor: "#0fc6c2", height: 44, fontWeight: "bold" }}
                >
                  确认录入货品
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 右侧：扫描判定结果面板 */}
        <Col xs={24} lg={14}>
          <Card 
            title="🎯 实时扫描判定决策" 
            bordered={false} 
            style={{ borderRadius: 12, minHeight: 400, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            {scanResult ? (
              <div>
                {scanResult.data.result === "PASSED" ? (
                  <Alert
                    message="品控检测：正常通过"
                    description={scanResult.message}
                    type="success"
                    showIcon
                    icon={<CheckCircleOutlined style={{ fontSize: 24 }} />}
                    style={{ borderRadius: 8, padding: 16 }}
                  />
                ) : (
                  <div>
                    <Alert
                      message="品控检测：货品已被暂扣拦截"
                      description={scanResult.message}
                      type="error"
                      showIcon
                      icon={<AlertOutlined style={{ fontSize: 24 }} />}
                      style={{ borderRadius: 8, padding: 16, marginBottom: 20 }}
                    />
                    
                    {/* 放行控制按钮 (仅对 HOLD 展示) */}
                    {scanResult.data.qcStatus === "HOLD" && (
                      <Card size="small" style={{ background: "#fffbe6", border: "1px solid #ffe58f", borderRadius: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <span style={{ fontWeight: "bold", color: "#d46b08", display: "block" }}>
                              🛡️ 品控主管纠错快速放行通道
                            </span>
                            <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                              当前登录角色为「{currentUser.username}」。仅限品控主管或管理员可以操作误判放行。
                            </span>
                          </div>
                          <Button
                            type="primary"
                            icon={<UnlockOutlined />}
                            disabled={currentUser.role !== "QC_LEADER" && currentUser.role !== "ADMIN"}
                            onClick={() => setReleaseModalOpen(true)}
                            style={{ backgroundColor: "#d46b08", borderColor: "#d46b08" }}
                          >
                            快速放行
                          </Button>
                        </div>
                      </Card>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ padding: "60px 0", textAlign: "center", color: "#bfbfbf" }}>
                <ScanOutlined style={{ fontSize: 64, marginBottom: 16, display: "block", margin: "0 auto" }} />
                <span>等待扫描录入数据，实时规则引擎结果将展示在此处。</span>
              </div>
            )}

            <div style={{ marginTop: 24 }}>
              <span style={{ fontWeight: "bold", fontSize: 14, color: "#16232b", display: "block", marginBottom: 12 }}>
                会话扫描历史流水
              </span>
              <Table 
                columns={columns} 
                dataSource={scanHistory} 
                size="small" 
                pagination={{ pageSize: 4 }} 
                locale={{ emptyText: "本次会话暂无扫描记录" }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 快速放行备注模态框 */}
      <Modal
        title="🔓 品控主管误判复核快速放行"
        open={releaseModalOpen}
        onCancel={() => setReleaseModalOpen(false)}
        onOk={handleQuickRelease}
        confirmLoading={releasing}
        okText="确认放行"
        cancelText="取消"
      >
        <div style={{ marginBottom: 16 }}>
          <Text type="secondary">此操作为品控主管专属特权。放行后将直接绕过工单审批，解锁该批次货物的暂扣锁定状态，并产生审计留痕日志。</Text>
        </div>
        <Form.Item label="强制放行原因描述 (强制必填)" required>
          <Input.TextArea 
            rows={3} 
            placeholder="请详细描述放行依据（例如：操作员扫描条码错误导致误报少件，实物已核对一致无误）"
            value={releaseReason}
            onChange={e => setReleaseReason(e.target.value)}
          />
        </Form.Item>
      </Modal>
    </div>
  );
}
