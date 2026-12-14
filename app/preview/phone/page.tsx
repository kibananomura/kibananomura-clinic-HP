import type { Metadata } from "next";
import PhoneClient from "./PhoneClient";

export const metadata: Metadata = {
  title: "スマホで見る呼び出し状況・発熱外来の到着受付（見本） | 木花のむら診療所",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PhoneClient />;
}
