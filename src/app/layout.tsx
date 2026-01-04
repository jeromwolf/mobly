import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BookmarkProvider } from "@/contexts/BookmarkContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Korean App Gallery - 한국 앱 UI/UX 디자인 갤러리",
  description: "토스, 카카오뱅크, 쿠팡 등 한국 인기 앱들의 UI/UX 디자인을 탐색하고 영감을 얻으세요.",
  keywords: ["UI 디자인", "UX 디자인", "한국 앱", "모바일 디자인", "디자인 영감"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BookmarkProvider>
          {children}
        </BookmarkProvider>
      </body>
    </html>
  );
}
