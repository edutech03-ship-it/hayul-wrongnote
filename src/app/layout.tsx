import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "하율이의 오답노트 👑",
  description: "중학교 문제 사진을 업로드하면 AI가 유사 문제를 만들어드려요!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
