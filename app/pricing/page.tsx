import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import PricingPageClient from "./PricingPageClient";

export const metadata: Metadata = {
  title: `料金のご案内（保険診療・自費診療） | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら診療所（宮崎市熊野）の保険診療・自費診療の料金案内。自費診療のメニューと料金は、2027年8月ごろに掲載します。",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
