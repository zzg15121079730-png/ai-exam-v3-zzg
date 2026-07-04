"use client";

import React, { useState, useEffect } from "react";
import { Layout, Menu, Select, Space, Avatar, Badge, Tag, Typography } from "antd";
import {
  HomeOutlined,
  ScanOutlined,
  AlertOutlined,
  AuditOutlined,
  MonitorOutlined,
  UserOutlined,
  ImportOutlined
} from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";

const { Header } = Layout;
const { Text } = Typography;

export interface DemoUser {
  username: string;
  role: string;
  warehouseId?: string;
  warehouseName?: string;
}

export const DEMO_USERS: Record<string, DemoUser> = {
  OPERATOR: { username: "张网点 (操作员)", role: "OPERATOR", warehouseId: "WH-MINHANG", warehouseName: "上海闵行莘庄仓" },
  APPROVER_L1: { username: "李网主管 (L1审批)", role: "APPROVER_L1", warehouseId: "WH-MINHANG", warehouseName: "上海闵行莘庄仓" },
  APPROVER_L2: { username: "王财务 (L2审批)", role: "APPROVER_L2", warehouseId: "ALL", warehouseName: "总部财务大厅" },
  QC_LEADER: { username: "赵品控 (品控主管)", role: "QC_LEADER", warehouseId: "WH-MINHANG", warehouseName: "上海闵行莘庄仓" },
  ADMIN: { username: "超级管理员 (ADMIN)", role: "ADMIN", warehouseId: "ALL", warehouseName: "系统控制台" },
};

export function HeaderNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<DemoUser>(DEMO_USERS.OPERATOR);

  useEffect(() => {
    // 初始化或读取 LocalStorage
    const saved = localStorage.getItem("v3-demo-user");
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch (e) {
        localStorage.setItem("v3-demo-user", JSON.stringify(DEMO_USERS.OPERATOR));
      }
    } else {
      localStorage.setItem("v3-demo-user", JSON.stringify(DEMO_USERS.OPERATOR));
    }
  }, []);

  const handleRoleChange = (roleKey: string) => {
    const selectedUser = DEMO_USERS[roleKey];
    if (selectedUser) {
      setCurrentUser(selectedUser);
      localStorage.setItem("v3-demo-user", JSON.stringify(selectedUser));
      // 触发页面刷新或通知
      window.dispatchEvent(new Event("storage"));
      window.location.reload();
    }
  };

  const navItems = [
    { key: "/", label: "🏠 控制台", icon: <HomeOutlined /> },
    { key: "/scan", label: "🔍 扫描品控台", icon: <ScanOutlined /> },
    { key: "/tickets", label: "📋 异常工单池", icon: <AlertOutlined /> },
    { key: "/approval", label: "⚖️ 待办审批大厅", icon: <AuditOutlined /> },
    { key: "/monitor", label: "🔌 接口同步监控", icon: <MonitorOutlined /> },
    { key: "/import", label: "📤 V2 录单解析", icon: <ImportOutlined /> },
  ];

  return (
    <Header style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "linear-gradient(90deg, #102a30 0%, #074747 100%)",
      padding: "0 24px",
      height: 64,
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      {/* 品牌标识 */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: "#0fc6c2",
          boxShadow: "0 0 10px #0fc6c2"
        }} />
        <span style={{
          color: "#fff",
          fontSize: 16,
          fontWeight: "bold",
          letterSpacing: "1px",
          fontFamily: "Outfit, sans-serif"
        }}>
          鲸天运单生命周期管家 <span style={{ color: "#0fc6c2", fontSize: 13 }}>V3</span>
        </span>
      </div>

      {/* 导航菜单 */}
      <div style={{ flex: 1, minWidth: 0, margin: "0 40px" }}>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[pathname]}
          onClick={({ key }) => router.push(key)}
          style={{
            background: "transparent",
            borderBottom: "none",
            lineHeight: "64px",
          }}
          items={navItems}
        />
      </div>

      {/* 演示角色切换器 */}
      <Space size="middle">
        <Space size="small">
          <Tag color="cyan" style={{ border: "1px solid #0fc6c2", borderRadius: 4, margin: 0 }}>
            {currentUser.warehouseName}
          </Tag>
        </Space>
        
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 10,
          background: "rgba(255,255,255,0.08)",
          padding: "4px 12px",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.15)"
        }}>
          <Avatar size="small" style={{ backgroundColor: "#0fc6c2" }} icon={<UserOutlined />} />
          <Text style={{ color: "#fff", fontSize: 13, marginRight: 4 }}>
            {currentUser.username}
          </Text>
          <Select
            size="small"
            style={{ width: 140 }}
            variant="borderless"
            value={currentUser.role}
            onChange={handleRoleChange}
            dropdownStyle={{ minWidth: 160 }}
            options={[
              { label: "网点操作员", value: "OPERATOR" },
              { label: "网点主管 (L1)", value: "APPROVER_L1" },
              { label: "财务主管 (L2)", value: "APPROVER_L2" },
              { label: "品控主管", value: "QC_LEADER" },
              { label: "超级管理员", value: "ADMIN" },
            ]}
          />
        </div>
      </Space>
    </Header>
  );
}
