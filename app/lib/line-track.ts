/**
 * 公式LINEのボタンが押されたことを記録する（どの場所・どのページから LINE へ進んだか）。
 * 名前・連絡先は送らない。集計は Supabase の line_click_summary（月1回のHP健康診断で見る）。2026-12-13
 */
export function trackLineClick(place: string) {
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify({ place, page: window.location.pathname });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/line-click", new Blob([body], { type: "application/json" }));
    } else {
      void fetch("/api/line-click", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
    }
  } catch {
    // 記録に失敗しても、LINE へは進める
  }
}
