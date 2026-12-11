import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import KodomoNetsuClient from "./KodomoNetsuClient";

export const metadata: Metadata = {
  title: `子どもの発熱・受診の目安フローチャート | ${BRAND.ja.titleSuffix}`,
  description:
    "子どもが熱を出したとき、今すぐ受診するか、翌日の受診でよいかを順番に確かめられるフローチャート。印刷して使えます。木花のむら診療所（宮崎市熊野）。",
  alternates: { canonical: "/materials/kodomo-netsu" },
};

export default function KodomoNetsuPage() {
  return <KodomoNetsuClient />;
}
