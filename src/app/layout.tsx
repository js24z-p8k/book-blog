import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "내 독서 기록",
  description: "읽은 책들을 기록하는 공간",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={geist.variable}>
      <body className="min-h-screen antialiased">
        <main className="mx-auto max-w-2xl px-5 py-14">{children}</main>
      </body>
    </html>
  );
}
