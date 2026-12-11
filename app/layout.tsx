import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SiteShell from "./components/SiteShell";
import ClinicJsonLd from "./components/ClinicJsonLd";
import GoogleAnalytics from "./components/GoogleAnalytics";
import ScrollToHash from "./components/ScrollToHash";
import { BRAND } from "./lib/brand";
import { BASE_URL, SITE_SEO } from "./lib/seo";

// 日本語は端末に入っている書体を使う（iPhone＝ヒラギノ、Android＝Noto Sans CJK、Windows＝游ゴシック／メイリオ）。
// Webフォントの日本語は約20ファイル・450KB以上あり、スマホで写真や本文の表示を遅らせていたため（2026-12-10 PageSpeed：LCP 4.7秒）。
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteTitle = SITE_SEO.title;
const siteDescription = SITE_SEO.description;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: [...SITE_SEO.keywords],
  authors: [{ name: BRAND.ja.primary }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "ja_JP",
    siteName: BRAND.ja.primary,
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    // Bing Webmaster Toolsで「サイト所有権の確認」＞「メタタグ」で発行された値に差し替えること。
    // 未発行の間はプレースホルダーのままにしておく（実在しないコードなので確認は失敗するが、
    // 実装のみ先行させている）。
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "PLACEHOLDER_BING_VERIFICATION_CODE",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#5B9B5A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={dmSans.variable}>
      <body>
        <ClinicJsonLd />
        <GoogleAnalytics />
        <ScrollToHash />
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
