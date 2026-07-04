// 运单全流程管理系统 V3 核心角色与状态机定义

export type UserRole = "OPERATOR" | "APPROVER_L1" | "APPROVER_L2" | "QC_LEADER" | "ADMIN";

export const ROLES: Record<UserRole, { label: string; permissions: string[] }> = {
  OPERATOR: {
    label: "网点/仓库操作员",
    permissions: ["scan:write", "ticket:create", "ticket:view"],
  },
  APPROVER_L1: {
    label: "一级审批人 (网点主管)",
    permissions: ["ticket:view", "ticket:approve_l1"],
  },
  APPROVER_L2: {
    label: "二级审批人 (财务主管)",
    permissions: ["ticket:view", "ticket:approve_l2", "rules:write"],
  },
  QC_LEADER: {
    label: "品控主管",
    permissions: ["ticket:view", "scan:quick_release", "scan:write", "ticket:approve_l1", "ticket:approve_l2"],
  },
  ADMIN: {
    label: "系统管理员",
    permissions: ["*"],
  },
};

// 异常类型定义
export const EXCEPTION_TYPES = {
  // 物流类异常
  LOGISTICS_LOSS: { label: "丢件", category: "LOGISTICS", defaultAction: "RE_SHIPPING_AND_PAYOUT" },
  LOGISTICS_DAMAGE: { label: "破损", category: "LOGISTICS", defaultAction: "RETURN_AND_PAYOUT" },
  LOGISTICS_REJECT: { label: "客户拒收", category: "LOGISTICS", defaultAction: "RETURN_TO_STOCK" },
  LOGISTICS_TIMEOUT: { label: "超时未签收", category: "LOGISTICS", defaultAction: "INVESTIGATE" },
  LOGISTICS_ADDR_ERR: { label: "收货地址错误", category: "LOGISTICS", defaultAction: "RE_SHIPPING" },
  // 品控类异常
  QC_QTY_DIFF: { label: "数量不符", category: "QC", defaultAction: "SUPPLIER_RECOVERY" },
  QC_DAMAGE: { label: "外观破损", category: "QC", defaultAction: "SUPPLIER_RECOVERY" },
  QC_SPEC_ERR: { label: "规格不符", category: "QC", defaultAction: "SUPPLIER_RECOVERY" },
  QC_LABEL_ERR: { label: "标签错误", category: "QC", defaultAction: "SUPPLIER_RECOVERY" },
  QC_BATCH_ERR: { label: "批次异常", category: "QC", defaultAction: "SUPPLIER_RECOVERY" },
};

// 工单状态
export type TicketStatus = 
  | "PENDING_APPROVAL" 
  | "APPROVAL_L1" 
  | "APPROVAL_L2" 
  | "EXECUTING" 
  | "COMPLETED" 
  | "CLOSED";

// 扫描品控暂扣状态
export type QcStatus = 
  | "NONE" 
  | "HOLD" 
  | "RELEASED" 
  | "RETURNED";

// 分级审批规则配置
export interface ApprovalConfig {
  l1MaxAmount: number; // 一级审批金额上限（如 500）
  approvalTimeoutMs: number; // 审批超时时长（毫秒，默认 24 小时）
  qcHoldTimeoutMs: number; // 品控暂扣超时时长（毫秒，默认 2 小时）
  resubmitLimit: number; // 重新提交次数上限（默认 3 次）
}

export const DEFAULT_APPROVAL_CONFIG: ApprovalConfig = {
  l1MaxAmount: 500.00,
  approvalTimeoutMs: 24 * 60 * 60 * 1000, // 24小时
  qcHoldTimeoutMs: 2 * 60 * 60 * 1000,   // 2小时
  resubmitLimit: 3,
};

// 状态机流转控制器
export class StateMachine {
  
  // 依据金额判定工单的初始审批状态
  public static getInitialStatus(amount: number, source: string, config = DEFAULT_APPROVAL_CONFIG): TicketStatus {
    // 扫描自动触发的品控工单，如果是异常触发，初始状态为 PENDING_APPROVAL
    // 依据金额规则进行流转：
    if (amount >= config.l1MaxAmount) {
      return "APPROVAL_L2"; // 超过阈值直接进入二级审批
    }
    return "APPROVAL_L1"; // 否则由一级审批
  }

  // 验证用户是否有操作权限
  public static checkPermission(role: UserRole, action: string): boolean {
    if (role === "ADMIN") return true;
    const permissions = ROLES[role]?.permissions || [];
    return permissions.includes("*") || permissions.includes(action);
  }

  // 自批自核回避性校验
  public static canApprove(role: UserRole, submitter: string, currentUser: string): boolean {
    if (role === "ADMIN") return true;
    // 提交人不能是审批人自己
    if (submitter === currentUser) {
      return false;
    }
    return true;
  }

  // 校验工单状态转移的合法性
  public static isValidTransition(current: TicketStatus, next: TicketStatus): boolean {
    const transitions: Record<TicketStatus, TicketStatus[]> = {
      PENDING_APPROVAL: ["APPROVAL_L1", "APPROVAL_L2", "CLOSED"],
      APPROVAL_L1: ["EXECUTING", "APPROVAL_L2", "PENDING_APPROVAL", "CLOSED"],
      APPROVAL_L2: ["EXECUTING", "PENDING_APPROVAL", "CLOSED"],
      EXECUTING: ["COMPLETED", "CLOSED"],
      COMPLETED: [],
      CLOSED: ["PENDING_APPROVAL"], // 允许关闭后重新开启重新提交
    };

    return transitions[current]?.includes(next) || false;
  }
}
