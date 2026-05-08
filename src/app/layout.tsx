import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

// 세련되고 현대적인 Inter 폰트 설정
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NoteMind | AI Study Assistant",
  description: "AI-powered handwriting summary and quiz generation for students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <div className="flex">
          {/* 전역 사이드바 */}
          <Sidebar />
          
          {/* 메인 콘텐츠 영역 (사이드바 너비 64만큼 왼쪽 여백 추가) */}
          <main className="flex-1 ml-64 min-h-screen p-8 transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
