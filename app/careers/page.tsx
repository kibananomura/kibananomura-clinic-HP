import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import CareersPageClient from "./CareersPageClient";

export const metadata: Metadata = {
  title: `看護師・医療事務 求人（平日中心・オープニングスタッフ） | ${BRAND.ja.titleSuffix}`,
  description:
    "宮崎市南部・2027年10月開所のオープニングスタッフ募集。看護師（常勤月給220,000〜270,000円（案）／パート時給1,180〜1,500円（案））、医療事務（常勤月給185,000〜215,000円（案）／パート時給1,100〜1,300円（案））。平日勤務が基本・土日祝休み・年間休日126日（2028年度見込み）、駐車場32台完備予定。",
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersPage() {
  return <CareersPageClient />;
}
