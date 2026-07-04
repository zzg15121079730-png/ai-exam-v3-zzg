import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConfigProvider, Layout } from "antd";
import zhCN from "antd/locale/zh_CN";
import "antd/dist/reset.css";
import { HeaderNav } from "@/components/HeaderNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "鲸天运单生命周期管理系统 V3",
  description: "全流程品控异常上报与分级审批系统",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className={inter.className} style={{ margin: 0, padding: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <ConfigProvider locale={zhCN} theme={{
          token: {
            colorPrimary: '#0fc6c2',
            borderRadius: 8,
          }
        }}>
          <HeaderNav />
          <Layout style={{ minHeight: 'calc(100vh - 64px)', background: '#f5fafb' }}>
            {children}
          </Layout>
        </ConfigProvider>
      </body>
    </html>
  );
}
