"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, Row, Col, Typography, Tag, Timeline, Button, Form, Input, Descriptions, Space, Alert, message, Modal, Spin, Select } from "antd";
import {
  FileTextOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  InboxOutlined,
  SafetyOutlined,
  UserOutlined,
  SwapOutlined
} from "@ant-design/icons";
import { EXCEPTION_TYPES } from "@/utils/stateMachine";

const { Title, Text, Paragraph } = Typography;

export default function TicketDetail() {
  const params = useParams();
  const router = useRouter();
  const ticketId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>({ role: "OPERATOR", username: "" });
  const [ticket, setTicket] = useState<any>(null);
  
  // 审批相关
  const [approving, setApproving] = useState(false);
  const [opinion, setOpinion] = useState("");

  // 重新提交相关
  const [resubmitOpen, setResubmitOpen] = useState(false);
  const [newDesc, setNewDesc] = useState("");
  const [resubmitting, setResubmitting] = useState(false);

  // 转交兜底相关
  const [reassigning, setReassigning] = useState(false);
  const [targetStore, setTargetStore] = useState("北京朝阳三里屯店");
  const [reassignReason, setReassignReason] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
    fetchTicketDetail();
  }, [ticketId]);

  const fetchTicketDetail = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tickets/${ticketId}`);
      const json = await res.json();
      if (res.ok && json.success) {
        setTicket(json.data);
        setNewDesc(json.data.description || "");
      } else {
        message.error("获取工单详情失败: " + json.error);
      }
    } catch (e) {
      message.error("请求工单出错");
    } finally {
      setLoading(false);
    }
  };

  // 处理审批 (同意/拒绝)
  const handleApproveAction = async (action: "APPROVE" | "REJECT") => {
    setApproving(true);
    try {
      const res = await fetch(`/api/tickets/${ticketId}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          approver: currentUser.username,
          role: currentUser.role,
          opinion: opinion || (action === "APPROVE" ? "审批通过" : "驳回重提"),
          version: ticket.version // 传递当前版本，防止并发冲突
        })
      });
      const json = await res.json();
      
      if (res.ok && json.success) {
        message.success(json.message);
        setOpinion("");
        fetchTicketDetail();
      } else {
        // 如果是并发冲突，返回 409
        if (res.status === 409) {
          Modal.error({
            title: "审批提交失败：并发冲突",
            content: json.error || "该工单已被其他审批人处理，请刷新页面重新获取状态。"
          });
        } else {
          message.error(json.error || "审批处理失败");
        }
      }
    } catch (e: any) {
      message.error("提交审批出错：" + e.message);
    } finally {
      setApproving(false);
    }
  };

  // 处理工单修改后重新提交
  const handleResubmit = async () => {
    setResubmitting(true);
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: newDesc,
          submitter: currentUser.username,
          role: currentUser.role
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        message.success(json.message);
        setResubmitOpen(false);
        fetchTicketDetail();
      } else {
        message.error(json.error || "重提失败");
      }
    } catch (e: any) {
      message.error("重新上报出错：" + e.message);
    } finally {
      setResubmitting(false);
    }
  };

  const handleReassign = async () => {
    if (!reassignReason) {
      message.error("请填写转交原因备注！");
      return;
    }
    setReassigning(true);
    try {
      const res = await fetch(`/api/tickets/${ticketId}/reassign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentRole: currentUser.role,
          targetStore,
          reason: reassignReason
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        message.success(json.message);
        setReassignReason("");
        fetchTicketDetail();
      } else {
        message.error(json.error || "转交失败");
      }
    } catch (e: any) {
      message.error("请求转交接口失败：" + e.message);
    } finally {
      setReassigning(false);
    }
  };

  if (loading) {
    return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}><Spin size="large" tip="载入工单数据中..." /></div>;
  }

  if (!ticket) {
    return <div style={{ padding: 40 }}><Alert message="工单不存在" type="error" /></div>;
  }

  // 计算权限和审批显示
  const isL1Ticket = ticket.status === "APPROVAL_L1";
  const isL2Ticket = ticket.status === "APPROVAL_L2";
  const isPendingAppv = ticket.status === "PENDING_APPROVAL";

  // 判定当前用户是否有权限处理
  const hasApprovePermission =
    (isL1Ticket && (currentUser.role === "APPROVER_L1" || currentUser.role === "ADMIN" || currentUser.role === "QC_LEADER")) ||
    (isL2Ticket && (currentUser.role === "APPROVER_L2" || currentUser.role === "ADMIN" || currentUser.role === "QC_LEADER"));

  // 判定是否触发自批自核回避规则
  const isSelfApproval = ticket.submitter === currentUser.username;
  const showApprovalCard = (isL1Ticket || isL2Ticket) && hasApprovePermission;

  // 异常类型及来源解析
  const exTypeDetail = (EXCEPTION_TYPES as any)[ticket.type];
  const typeLabel = exTypeDetail?.label || ticket.type;
  
  // 时延与倒计时计算 (模拟)
  const isTimeoutAlert = isL1Ticket || isL2Ticket;

  return (
    <div style={{ padding: "28px 40px" }}>
      {/* 顶部面包屑与标题 */}
      <div style={{ marginBottom: 24 }}>
        <Space>
          <a onClick={() => router.push("/tickets")}>← 返回工单池</a>
        </Space>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: "bold", color: "#16232b" }}>异常工单详情: {ticket.id.slice(0, 8)}...</h2>
          <Tag color={ticket.source === "SCAN_TRIGGER" ? "cyan" : "purple"}>
            {ticket.source === "SCAN_TRIGGER" ? "品控自动拦截" : "物流手工上报"}
          </Tag>
        </div>
      </div>

      {/* 自批自核回避提示 */}
      {showApprovalCard && isSelfApproval && (
        <Alert
          message="🔒 触发合规回避限制"
          description="为了防止“自批自核”违规，你作为该异常工单的【上报人】，无权自己审批该笔业务。请更换其他审批账号登录操作。"
          type="warning"
          showIcon
          style={{ marginBottom: 20, borderRadius: 8 }}
        />
      )}

      <Row gutter={24}>
        {/* 左侧：工单详细内容与运单快照 */}
        <Col xs={24} lg={16}>
          {/* 核心工单特征 */}
          <Card 
            title={<span><FileTextOutlined style={{ marginRight: 8, color: "#0fc6c2" }} />工单基本信息 (版本号: V{ticket.version})</span>}
            bordered={false} 
            style={{ borderRadius: 12, marginBottom: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="工单ID" span={2}>{ticket.id}</Descriptions.Item>
              <Descriptions.Item label="异常大类">{ticket.source === "SCAN_TRIGGER" ? "品控异常" : "在途物流异常"}</Descriptions.Item>
              <Descriptions.Item label="异常分类"><strong>{typeLabel}</strong></Descriptions.Item>
              <Descriptions.Item label="上报人">{ticket.submitter}</Descriptions.Item>
              <Descriptions.Item label="重新提交次数">{ticket.resubmitCount} / 3 次</Descriptions.Item>
              <Descriptions.Item label="上报时间" span={2}>{new Date(ticket.createdAt).toLocaleString("zh-CN")}</Descriptions.Item>
              <Descriptions.Item label="当前工单状态" span={2}>
                <Tag color={
                  ticket.status === "COMPLETED" ? "success" : 
                  ticket.status === "PENDING_APPROVAL" ? "warning" : 
                  ticket.status === "CLOSED" ? "default" : "processing"
                }>
                  {ticket.status === "COMPLETED" ? "已结案 (完成联动)" : 
                   ticket.status === "PENDING_APPROVAL" ? "待重新提交 (驳回)" :
                   ticket.status === "APPROVAL_L1" ? "待一级审批" :
                   ticket.status === "APPROVAL_L2" ? "待二级审批" :
                   ticket.status === "EXECUTING" ? "处理执行中" :
                   ticket.status === "CLOSED" ? "快速放行关闭" : ticket.status}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="工单详情描述" span={2}>
                <Paragraph style={{ margin: 0, whiteSpace: "pre-wrap" }}>{ticket.description}</Paragraph>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* 运单本地快照表展示 */}
          <Card 
            title={<span><InboxOutlined style={{ marginRight: 8, color: "#0fc6c2" }} />关联 V2 运单数据快照 (只读)</span>}
            bordered={false} 
            style={{ borderRadius: 12, marginBottom: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            {ticket.waybill ? (
              <div>
                <Descriptions column={2} bordered size="small" style={{ marginBottom: 12 }}>
                  <Descriptions.Item label="原运单号">{ticket.waybill.id}</Descriptions.Item>
                  <Descriptions.Item label="外部关联码">{ticket.waybill.externalCode || "-"}</Descriptions.Item>
                  <Descriptions.Item label="发货门店">{ticket.waybill.receiverStore || "-"}</Descriptions.Item>
                  <Descriptions.Item label="收件人姓名">{ticket.waybill.receiverName}</Descriptions.Item>
                  <Descriptions.Item label="联系人电话">{ticket.waybill.receiverPhone}</Descriptions.Item>
                  <Descriptions.Item label="派送详细地址">{ticket.waybill.receiverAddress}</Descriptions.Item>
                  <Descriptions.Item label="货品保价金额" span={2}>
                    <Text type="danger" style={{ fontWeight: "bold", fontSize: 16 }}>
                      ¥{Number(ticket.waybill.amount).toFixed(2)}
                    </Text>
                  </Descriptions.Item>
                </Descriptions>
                <div style={{ textAlign: "right" }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    数据源新鲜度：使用本地快照 (同步于: {new Date(ticket.waybill.syncTime).toLocaleString("zh-CN")})
                  </Text>
                </div>
              </div>
            ) : (
              <Alert message="未绑定有效的运单快照" type="warning" />
            )}
          </Card>

          {/* 下游联动执行明细 (已结案工单显示) */}
          {ticket.status === "COMPLETED" && (
            <Card 
              title={<span><SafetyOutlined style={{ marginRight: 8, color: "#52c41a" }} />下游执行联动对账记录 (数据一致性)</span>}
              bordered={false} 
              style={{ borderRadius: 12, border: "1px solid #d9f7be", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}
            >
              <Descriptions column={2} bordered size="small">
                {ticket.payouts && ticket.payouts.length > 0 && (
                  <>
                    <Descriptions.Item label="理赔/追偿方向">
                      <Tag color={ticket.payouts[0].direction === "RECOVERY_SUPPLIER" ? "blue" : "red"}>
                        {ticket.payouts[0].direction === "RECOVERY_SUPPLIER" ? "向供应商追偿" : "赔付给客户"}
                      </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="财务对账金额">¥{Number(ticket.payouts[0].amount).toFixed(2)}</Descriptions.Item>
                    <Descriptions.Item label="结算方式说明" span={2}>{ticket.payouts[0].accountingMethod}</Descriptions.Item>
                  </>
                )}
                {ticket.inventoryLogs && ticket.inventoryLogs.length > 0 && (
                  <Descriptions.Item label="联动库存异动流水" span={2}>
                    <div style={{ background: "#f9f9f9", padding: 10, borderRadius: 6 }}>
                      {ticket.inventoryLogs.map((inv: any) => (
                        <div key={inv.id} style={{ fontSize: 13, lineHeight: "24px" }}>
                          • 货品 <strong>{inv.skuCode}</strong>，库存变动 
                          <span style={{ fontWeight: "bold", color: inv.changeQty > 0 ? "#52c41a" : "#ff4d4f" }}>
                            {inv.changeQty > 0 ? ` +${inv.changeQty} ` : ` ${inv.changeQty} `}
                          </span>
                          (类型: <Tag>{inv.type}</Tag>)
                        </div>
                      ))}
                    </div>
                  </Descriptions.Item>
                )}
              </Descriptions>
            </Card>
          )}

          {/* 驳回修改重提 (对于 PENDING_APPROVAL 的原上报人可用) */}
          {isPendingAppv && (
            <Card style={{ borderRadius: 12, background: "#fffbe6", border: "1px solid #ffe58f" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span style={{ fontWeight: "bold", color: "#d46b08", display: "block" }}>
                    ⚠️ 工单已被审批人驳回，请根据审核意见修改并重新提交
                  </span>
                  <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                    重新提交有次数限制。当前已提交过 {ticket.resubmitCount} 次，上限为 3 次。
                  </span>
                </div>
                <Button 
                  type="primary" 
                  onClick={() => setResubmitOpen(true)}
                  style={{ backgroundColor: "#d46b08", borderColor: "#d46b08" }}
                >
                  重新配置并提交
                </Button>
              </div>
            </Card>
          )}
        </Col>

        {/* 右侧：审批工作台 & 审计流时间轴 */}
        <Col xs={24} lg={8}>
          {/* 审批操作工作台 */}
          {showApprovalCard && !isSelfApproval && (
            <Card 
              title={<span><AuditOutlined style={{ marginRight: 8, color: "#0fc6c2" }} />审批处理工作台</span>}
              bordered={false} 
              style={{ borderRadius: 12, marginBottom: 20, boxShadow: "0 4px 12px rgba(15, 198, 194, 0.08)" }}
            >
              <Form layout="vertical">
                <Form.Item label="填写审批/驳回意见描述" required>
                  <Input.TextArea
                    rows={3}
                    placeholder="请输入审批同意的原因，或拒绝并需要上报员重新核准的事项..."
                    value={opinion}
                    onChange={e => setOpinion(e.target.value)}
                  />
                </Form.Item>
                <Form.Item style={{ marginBottom: 0 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    <Button
                      type="primary"
                      danger
                      onClick={() => handleApproveAction("REJECT")}
                      loading={approving}
                      style={{ flex: 1, height: 40 }}
                    >
                      ❌ 拒绝驳回
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => handleApproveAction("APPROVE")}
                      loading={approving}
                      style={{ flex: 1, height: 40, backgroundColor: "#0fc6c2", borderColor: "#0fc6c2" }}
                    >
                      同意通过
                    </Button>
                  </div>
                </Form.Item>
              </Form>
            </Card>
          )}

          {/* 离职/禁用转交兜底控制台 */}
          {(currentUser.role === "ADMIN" || currentUser.role === "QC_LEADER" || currentUser.role === "APPROVER_L2") && 
           (ticket.status === "APPROVAL_L1" || ticket.status === "APPROVAL_L2") && (
            <Card
              title={<span><SwapOutlined style={{ marginRight: 8, color: "#fa8c16" }} />审批人离职/禁用转交兜底</span>}
              bordered={false}
              style={{ borderRadius: 12, marginBottom: 20, boxShadow: "0 4px 12px rgba(250, 140, 22, 0.08)" }}
            >
              <Form layout="vertical">
                <Form.Item label="转交至目标网点/门店" required>
                  <Select 
                    value={targetStore} 
                    onChange={setTargetStore}
                    options={[
                      { value: "上海闵行莘庄店", label: "上海闵行莘庄店" },
                      { value: "北京朝阳三里屯店", label: "北京朝阳三里屯店" },
                      { value: "深圳南山科技园店", label: "深圳南山科技园店" },
                      { value: "广州天河体育中心店", label: "广州天河体育中心店" },
                      { value: "杭州西湖断桥店", label: "杭州西湖断桥店" }
                    ]}
                  />
                </Form.Item>
                <Form.Item label="转交原因说明" required>
                  <Input.TextArea
                    rows={2}
                    placeholder="请输入转交依据，例如：原处理网点负责人已禁用，紧急转交新网点接管处理..."
                    value={reassignReason}
                    onChange={e => setReassignReason(e.target.value)}
                  />
                </Form.Item>
                <Form.Item style={{ marginBottom: 0 }}>
                  <Button
                    type="primary"
                    block
                    onClick={handleReassign}
                    loading={reassigning}
                    style={{ backgroundColor: "#fa8c16", borderColor: "#fa8c16", height: 38 }}
                  >
                    🔀 执行转交兜底
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          )}

          {/* 审计日志 / 时间轴 */}
          <Card 
            title="⏱ 审批轨迹与审计日志" 
            bordered={false} 
            style={{ borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
          >
            <Timeline mode="left">
              {/* 上报记录 */}
              <Timeline.Item dot={<UserOutlined style={{ fontSize: 16, color: "#0fc6c2" }} />}>
                <div>
                  <strong>{ticket.submitter}</strong> 上报了工单
                  <div style={{ fontSize: 11, color: "#86909c" }}>
                    {new Date(ticket.createdAt).toLocaleString("zh-CN")}
                  </div>
                </div>
              </Timeline.Item>

              {/* 审批历史流 */}
              {ticket.approvals?.map((appv: any) => (
                <Timeline.Item 
                  key={appv.id}
                  color={appv.result === "APPROVED" ? "green" : "red"}
                >
                  <div>
                    <strong>{appv.approver}</strong> 进行了审批 (L{appv.level}) - 
                    <strong style={{ color: appv.result === "APPROVED" ? "#52c41a" : "#f5222d" }}>
                      {appv.result === "APPROVED" ? " 通过" : " 驳回"}
                    </strong>
                    <div style={{ fontSize: 13, background: "#f5f5f5", padding: "6px 10px", borderRadius: 4, marginTop: 4 }}>
                      {appv.opinion}
                    </div>
                    <div style={{ fontSize: 11, color: "#86909c", marginTop: 2 }}>
                      {new Date(appv.actionTime).toLocaleString("zh-CN")}
                    </div>
                  </div>
                </Timeline.Item>
              ))}

              {/* 结束归档状态 */}
              {ticket.status === "COMPLETED" && (
                <Timeline.Item color="green" dot={<CheckCircleOutlined style={{ fontSize: 16, color: "#52c41a" }} />}>
                  <div>
                    <strong>工单已结案</strong>
                    <div style={{ fontSize: 11, color: "#86909c" }}>自动扣减库存并完成理赔账目</div>
                  </div>
                </Timeline.Item>
              )}
              {ticket.status === "CLOSED" && (
                <Timeline.Item color="gray" dot={<CloseCircleOutlined style={{ fontSize: 16, color: "#bfbfbf" }} />}>
                  <div>
                    <strong>误判放行归档</strong>
                  </div>
                </Timeline.Item>
              )}
            </Timeline>
          </Card>
        </Col>
      </Row>

      {/* 被驳回重新提交 Modal */}
      <Modal
        title="📥 重新编辑并上报异常"
        open={resubmitOpen}
        onCancel={() => setResubmitOpen(false)}
        onOk={handleResubmit}
        confirmLoading={resubmitting}
        okText="重新上报"
        cancelText="取消"
      >
        <div style={{ marginBottom: 12 }}>
          <Alert message="请根据驳回意见，修改并补充详细情况。重新提交会增加重提次数。" type="info" showIcon />
        </div>
        <Form.Item label="更新后的异常详细描述" required>
          <Input.TextArea
            rows={4}
            value={newDesc}
            onChange={e => setNewDesc(e.target.value)}
            placeholder="请在此输入补充核查后的更正描述..."
          />
        </Form.Item>
      </Modal>
    </div>
  );
}

// 审批图标辅助占位
function AuditOutlined(props: any) {
  return <SafetyOutlined {...props} />;
}
