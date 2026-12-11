import type { Metadata } from "next";
import RecruitNewsClient from "./RecruitNewsClient";

// 面接を受けた方だけが見るページ。検索には出さない
export const metadata: Metadata = {
  title: "面接を受けた方へのお知らせ｜木花のむら診療所",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RecruitNewsClient />;
}
