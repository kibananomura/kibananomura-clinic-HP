import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import MaterialsClient from "./MaterialsClient";

export const metadata: Metadata = {
  title: `実用資料（印刷して使える健康の資料） | ${BRAND.ja.titleSuffix}`,
  description:
    "子どもの発熱のときの受診の目安など、ご家庭で印刷して使える健康の資料をまとめています。木花のむら診療所（宮崎市熊野、2027年10月開院予定）。",
  alternates: { canonical: "/materials" },
};

export default function MaterialsPage() {
  return <MaterialsClient />;
}
