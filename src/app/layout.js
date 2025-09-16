"use client";

import "antd/dist/reset.css";
import "./globals.css";
import { Layout, Menu } from "antd";
import Link from "next/link";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
  GithubOutlined,
  LinkedinOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          {/* HEADER */}
          <Header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1000,
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            <Menu theme="dark" mode="horizontal">
              <Menu.Item key="1" icon={<HomeOutlined />}>
                <Link href="/">Home</Link>
              </Menu.Item>
              <Menu.Item key="2" icon={<InfoCircleOutlined />}>
                <Link href="/about">About</Link>
              </Menu.Item>
              <Menu.Item key="3" icon={<PhoneOutlined />}>
                <Link href="/contact">Contact</Link>
              </Menu.Item>
            </Menu>
          </Header>

          {/* CONTENT */}
          <Content style={{ padding: "30px 50px", background: "linear-gradient(180deg, #f9f9f9, #e6f0ff)" }}>
            {children}
          </Content>

          {/* FOOTER */}
          <Footer style={{ textAlign: "center" }}>
           
            <a href="https://github.com" target="_blank"><GithubOutlined style={{ margin: "0 8px" }} /></a>
            <a href="https://linkedin.com" target="_blank"><LinkedinOutlined /></a>
          </Footer>
        </Layout>
      </body>
    </html>
  );
}
