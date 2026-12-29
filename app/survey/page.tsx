import type { Metadata } from "next";
import { after } from "next/server";
import { headers } from "next/headers";
import Image from "next/image";
import { SURVEY_FORM_BASE, SURVEY_SOURCES } from "../lib/survey";
import SurveyFormFrame from "./SurveyFormFrame";

/**
 * アンケートの入口（2026-12-26 所長指示で中継として作り、2026-12-29 所長指示で画面つきに変えた）。
 * Googleフォームの中の表の画像が Instagram の中の画面で「？」に壊れるため、
 * 診療時間の表（案）をこのページに置き、その下にフォームを埋め込む。表を見てから答えられる順番。
 * - /survey?from=instagram のように媒体を付けると、
 *   ①押された回数を line_clicks に「survey_link_媒体」として数え（表示のあとで書くので遅くならない）
 *   ②フォームの「何で知りましたか」をその媒体が選ばれた状態で開く
 * - from がない・知らない値のときは「ホームページ・所長ブログ」で開く（数える記号は survey_link_none）
 * - リンクのプレビューを作るための機械のアクセスは数えない。名前・IP・連絡先は保存しない
 */
const BOT_UA =
  /bot|crawl|spider|facebookexternalhit|facebot|line-poker|preview|whatsapp|telegram|slack|discord|skype|headless|curl|wget|python|go-http|axios|node-fetch|okhttp|java\//i;

export const metadata: Metadata = {
  title: "診療時間・曜日アンケート | 木花のむら診療所",
  description: "2027年10月1日 開所予定の木花のむら診療所の、診療時間・曜日についてのアンケートです。",
  robots: { index: false, follow: false },
};

export default async function SurveyPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.from) ? sp.from[0] : sp.from;
  const from = (raw ?? "").toLowerCase();
  const known = Object.prototype.hasOwnProperty.call(SURVEY_SOURCES, from);
  const choice = known ? SURVEY_SOURCES[from as keyof typeof SURVEY_SOURCES] : SURVEY_SOURCES.hp;
  const formUrl = `${SURVEY_FORM_BASE}&entry.1744693976=${encodeURIComponent(choice)}`;

  const ua = (await headers()).get("user-agent") ?? "";
  if (ua && !BOT_UA.test(ua)) {
    const place = `survey_link_${known ? from : "none"}`;
    after(async () => {
      const sb = process.env.CHATBOT_LOG_SUPABASE_URL;
      const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
      if (!sb || !key) return;
      const res = await fetch(`${sb}/rest/v1/rpc/log_line_click`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
        body: JSON.stringify({ p_place: place, p_page: "/survey" }),
      }).catch(() => null);
      if (!res?.ok) console.error("survey link log failed", res?.status);
    });
  }

  return (
    <div className="page-top mx-auto max-w-2xl px-4 pb-16">
      <h1 className="text-center text-xl font-bold text-ink sm:text-2xl">診療時間・曜日アンケート</h1>
      <p className="mt-3 text-center text-sm leading-relaxed text-ink/80 [word-break:keep-all]">
        下の表（案）をご覧になってから、お答えください。
      </p>
      <p className="mt-3 text-center">
        <a
          href="#survey-form"
          className="inline-block rounded-full bg-[#1D6B3A] px-5 py-2 text-sm font-bold text-white [word-break:keep-all]"
        >
          ↓ 表の下にアンケートがあります
        </a>
      </p>
      <div className="mx-auto mt-5 max-w-[480px] overflow-hidden rounded-2xl shadow-card">
        <Image
          src="/survey/hours-plan-2026-12-29.jpg"
          alt="今の予定（案）。午前8:30〜12:30、午後15:00〜18:30。月〜金は午前・午後とも診療、水曜の午後だけ16:00〜19:30。土・日は夕方にけが外来を不定期で開き、両方開く週も、どちらも開かない週もあります。祝日は休診。受付は終了の15分前まで。"
          width={720}
          height={1270}
          priority
          sizes="(max-width: 520px) 100vw, 480px"
          className="h-auto w-full"
        />
      </div>
      <SurveyFormFrame formUrl={formUrl} />
    </div>
  );
}
