import type { Metadata } from "next";
import PreviewClient from "./PreviewClient";

// 開所後のホームページの見本（公式LINEの友だち向けの先行公開。合言葉はLINEの中でだけ伝える）。2026-12-13 所長承認
export const metadata: Metadata = {
  title: "開所後のホームページ（先行公開） | 木花のむら診療所",
  robots: { index: false, follow: false },
  alternates: { canonical: "/preview" },
};

export default function PreviewPage() {
  return <PreviewClient />;
}
