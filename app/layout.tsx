import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PackAgent — 包装设计，从需求到刀模",
  description:
    "PackAgent 将产品需求、工程规格、二维刀模、折叠预览与 Blender 模型连接为同一条可检查的本地包装设计流程。",
  keywords: ["PackAgent", "包装设计", "刀模", "Blender", "包装盒"],
  openGraph: {
    title: "PackAgent — 包装设计，从需求到刀模",
    description:
      "描述产品、确认尺寸，生成二维刀模、可折叠模型与 SVG、PDF、DXF、GLB 和 Blender 文件。",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "PackAgent 包装设计工作台" }],
  },
  alternates: {
    canonical: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PackAgent — 包装设计，从需求到刀模",
    description: "从产品需求到刀模、3D 模型与 Blender 输出的本机包装设计工作台。",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
