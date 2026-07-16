import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "LLM Hardware Lab · 本地大模型硬件决策器",
    description:
      "比较 DeepSeek、Qwen 等本地大模型在不同硬件平台上的内存需求、速度预期和整机成本。",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "LLM Hardware Lab · 本地大模型硬件决策器",
      description: "把模型容量、推理速度与整机成本放在同一把尺子上。",
      type: "website",
      images: [`${origin}/og.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: "LLM Hardware Lab · 本地大模型硬件决策器",
      description: "把模型容量、推理速度与整机成本放在同一把尺子上。",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
