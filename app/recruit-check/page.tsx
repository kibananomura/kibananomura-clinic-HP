import type { Metadata } from "next";
import RecruitCheckClient from "./RecruitCheckClient";

// 採用選考で、パスワードをお知らせした方だけが使うページ。検索には出さない
export const metadata: Metadata = {
  title: "現場スタイル確認シート｜木花のむら総合診療所 採用選考",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RecruitCheckClient />;
}
