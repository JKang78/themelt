import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/navbar";

const title = "The Melt Korea";
const description =
  "한국 주요 이슈를 진보·중도·보수 시각으로 동시에 비교해 볼 수 있는 듀얼 뷰 뉴스 대시보드";

export const metadata: Metadata = {
  metadataBase: new URL("https://themelt.vercel.app"),
  title: {
    default: title,
    template: `%s | ${title}`,
  },
  description,
  openGraph: {
    title,
    description,
    url: "https://themelt.vercel.app",
    siteName: title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark" suppressHydrationWarning>
      <body className="bg-zinc-950 text-zinc-100 font-sans">
        <Providers>
          <Navbar />
          <main className="mx-auto max-w-6xl px-6 pb-16 pt-28">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
