/**
 * LINE公式アカウントのURLを一元管理する。
 * 環境変数 NEXT_PUBLIC_LINE_URL が設定されていればそれを優先し、
 * 未設定の場合は下記のデフォルト値を使う。両方とも空の場合、
 * LINE関連のリンク（app/components/LineLink.tsx 等）は
 * 「現在LINE公式アカウントを開設準備中です」という表示に自動で切り替わる。
 */
export const LINE_URL = process.env.NEXT_PUBLIC_LINE_URL || "https://line.me/R/ti/p/@337njouw";

/** Facebookページ「木花のむら診療所」（公開。2026-11-12から毎日投稿） */
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595134787241";

/** Instagram（2026-11-03開設。空にすると、フッターのアイコンを出さない） */
export const INSTAGRAM_URL = "https://www.instagram.com/kibananomura/";

/** YouTubeチャンネル（2026-11-14開設。所長が所長ブログの内容を短く話すショート動画） */
export const YOUTUBE_URL = "https://www.youtube.com/@kibananomura";

/**
 * LINE_URL に媒体別の UTM を付けたURLを返す（どの入口から登録されたかを分けて見るため。2026-12-19 所長承認）。
 * LINE_URL がすでにクエリを持っていれば & でつなぐ。LINE_URL が空なら空のまま返す。
 */
export function lineUrlWithUtm(utm: Record<string, string>): string {
  if (!LINE_URL) return LINE_URL;
  const q = new URLSearchParams(utm).toString();
  if (!q) return LINE_URL;
  const [base, hash] = LINE_URL.split("#");
  const sep = base.includes("?") ? (base.endsWith("?") || base.endsWith("&") ? "" : "&") : "?";
  return `${base}${sep}${q}${hash !== undefined ? `#${hash}` : ""}`;
}
