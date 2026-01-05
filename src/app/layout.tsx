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
  title: "Mobly - Global App UI/UX Design Gallery",
  description: "Discover design patterns from the world's best apps. Browse 86+ apps and 596+ screens from Toss, Instagram, Spotify, and more.",
  keywords: ["UI design", "UX design", "mobile design", "app design", "design inspiration", "Mobbin alternative"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
