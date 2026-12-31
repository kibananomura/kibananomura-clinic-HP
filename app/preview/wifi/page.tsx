import { redirect } from "next/navigation";

// 無料Wi-Fiの案内はやめた（2027-01-01 所長決定：呼び出し状況はふだんのスマホの通信で開く）。前のURLは「スマホで見る院内の画面」へ
export default function Page() {
  redirect("/preview/phone");
}
