import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "مهارات",
  description: "منصة توثيق المهارات والإنجازات غير الأكاديمية — الكلية التقنية العالمية",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={arabic.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}