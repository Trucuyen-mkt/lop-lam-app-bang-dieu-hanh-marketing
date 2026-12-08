import type { Metadata } from "next";
import "./globals.css";
import { PhienProvider } from "@/components/phien";
import { SCRIPT_GIAO_DIEN } from "@/components/che-do-toi";

export const metadata: Metadata = {
  title: "Bảng điều hành Marketing",
  description: "Theo dõi quảng cáo, nội dung và công việc ở một chỗ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_GIAO_DIEN }} />
      </head>
      <body className="antialiased">
        <PhienProvider>{children}</PhienProvider>
      </body>
    </html>
  );
}
