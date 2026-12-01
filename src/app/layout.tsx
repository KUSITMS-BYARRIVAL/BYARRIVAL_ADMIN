import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "./_components/providers";

const pretendard = localFont({
  src: [
    { path: "../assets/fonts/Pretendard-Regular.woff2", weight: "400" },
    { path: "../assets/fonts/Pretendard-Medium.woff2", weight: "500" },
    { path: "../assets/fonts/Pretendard-SemiBold.woff2", weight: "600" },
    { path: "../assets/fonts/Pretendard-Bold.woff2", weight: "700" },
  ],
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "도착까지 어드민",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
