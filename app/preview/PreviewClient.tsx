"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * 開所後のトップページの見本（/preview）。公式LINEの友だちだけが合言葉で開ける「先行公開」。
 * 見本なので中身は秘密ではない（合言葉は特別感のため。公開リポジトリに照合用の記号だけ置く）。
 * スマホは「写真＋一言＋今の受付状況＋主ボタン1つ＋絵のタイル」だけにして、文字を減らす（2026-12-13 所長：midoricho.jp のスマホを参考に）。
 * 数字・日付・ボタンは仮。開所前に本番のトップへ作り替える。
 */
const HASH = "3a3837a6f281876e6b98426b3e86ed18e89350a8305b4595c8deab3fddddb90d";
const KEY = "kibana-preview-ok";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function PreviewClient() {
  const [ok, setOk] = useState<boolean | null>(null);
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);
  useEffect(() => setOk(localStorage.getItem(KEY) === "1"), []);
  if (ok === null) return <div className="min-h-screen bg-cream" />;
  if (!ok)
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream px-6">
        <form
          className="w-full max-w-sm rounded-[1.75rem] bg-white p-7 text-center shadow-card"
          onSubmit={async (e) => {
            e.preventDefault();
            const h = await sha256(`kibana-preview:${code.trim().toLowerCase()}`);
            if (h === HASH) {
              localStorage.setItem(KEY, "1");
              setOk(true);
            } else setErr(true);
          }}
        >
          <img src="/logo-emblem.png" alt="" className="mx-auto h-14 w-auto" />
          <h1 className="mt-3 text-lg font-bold text-ink">開所後のホームページを先行公開中</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">公式LINEでお知らせした合言葉を入れてください。</p>
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setErr(false);
            }}
            className="mt-5 w-full rounded-full border border-ink/15 px-5 py-3 text-center text-base"
            placeholder="合言葉"
            autoComplete="off"
          />
          {err && <p className="mt-2 text-xs font-bold text-[#b34a1a]">合言葉がちがうようです</p>}
          <button className="mt-4 w-full rounded-full bg-primary py-3 font-bold text-white">見る</button>
          <p className="mt-5 text-xs text-ink/50">
            合言葉は <Link href="/line" className="font-bold text-primary underline">公式LINE</Link> の友だちにお届けしています
          </p>
        </form>
      </main>
    );
  return <Preview />;
}

/* ---------- ここから見本 ---------- */

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
// 来所のしかたが変わる入口（熱・せき・けが・子ども）。「熱」と「せき」は分ける（せきだけの方はぜんそく等のこともあり、発熱外来へ行くか迷わせない。2026-12-13 所長）
const ROUTES: { label: string; sub: string; d: string; hot?: boolean }[] = [
  { label: "熱がある", sub: "発熱外来。来所前にWeb問診を", d: "M14 14.5V5a2 2 0 10-4 0v9.5a4 4 0 104 0zM12 9v7", hot: true },
  { label: "せき・息苦しい", sub: "熱がなくても先に問診を", d: "M12 3v8M12 11c-2 0-3-2-5-2-2 0-3 3-3 7 0 3 1 5 3 5 3 0 5-3 5-6M12 11c2 0 3-2 5-2 2 0 3 3 3 7 0 3-1 5-3 5-3 0-5-3-5-6" },
  { label: "けが・やけど", sub: "すぐ処置が要るときは電話を", d: "M5 15l10-10 4 4-10 10H5v-4zM12 8l4 4" },
  { label: "子どもの受診", sub: "保護者の方が問診を", d: "M12 10a3 3 0 100-6 3 3 0 000 6zM7 21v-4a5 5 0 0110 0v4M10 7h.01M14 7h.01" },
];
// そのほかの症状（来所のしかたは通常どおり）
const TILES: { label: string; d: string }[] = [
  { label: "おなか", d: "M12 21a8 8 0 01-8-8c0-4 3-6 5-6h6c2 0 5 2 5 6a8 8 0 01-8 8zM12 12v2" },
  { label: "血圧・血糖", d: "M3 12h4l2-5 4 10 2-5h6" },
  { label: "健診の結果", d: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2" },
  { label: "何科か迷う", d: "M9 9a3 3 0 115 2c-1 1-2 1.5-2 3M12 18h.01M12 22a10 10 0 100-20 10 10 0 000 20z" },
];

function Tile({ label, d }: { label: string; d: string }) {
  return (
    <a className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-primary/25 bg-white py-5 text-primary-dark">
      <svg viewBox="0 0 24 24" className="h-10 w-10" {...ICON}>
        <path d={d} />
      </svg>
      <span className="text-sm font-bold">{label}</span>
    </a>
  );
}

// 2027年11月（1日は月曜）。土日のけが外来・祝日・一部休診は見本。
// けが外来は所長が対応できる土日だけ。毎週あるように見える書き方（「土日も けが外来」など）はしない（2026-12-13 所長）
// けが外来の日と時間（見本）。毎週・毎日あるように見えないよう虫食いにし、時間もばらばらにする
// （両方開く週・どちらも開かない週・片方だけの週を混ぜる。2026-12-13 所長、2026-12-30 所長指示で8日中7日→4日に）
const INJURY: Record<number, [string, string]> = {
  6: ["17:00", "18:30"],
  7: ["16:30", "18:00"],
  20: ["17:30", "19:00"],
  28: ["17:00", "18:00"],
};
const CAL = Array.from({ length: 30 }, (_, i) => {
  const d = i + 1;
  const dow = i % 7; // 0=月
  if (d === 3 || d === 23) return { d, k: "h", s: "休診" };
  if (INJURY[d]) return { d, k: "sp", s: INJURY[d][0], e: `〜${INJURY[d][1]}` };
  if (dow >= 5) return { d, k: "c", s: "" };
  if (d === 26) return { d, k: "hf", s: "午後休" };
  return { d, k: "n", s: "" };
});
const CAL_CLS: Record<string, string> = {
  n: "bg-[#f4f8f5] text-ink",
  c: "bg-[#f1f1f1] text-ink/35",
  h: "bg-[#ffe7dc] text-[#b34a1a]",
  sp: "bg-[#f08c2e] text-white",
  hf: "bg-[#fff4e5] text-[#8a4b00]",
};

function Calendar() {
  // 見本の月の第3週（15〜21日）で、今日と同じ曜日の日に枠を付ける。上の診療時間の表の「今日」とそろえる（2026-12-16 所長指摘：固定の18日〈木〉とずれていた）
  const [mark, setMark] = useState(-1);
  useEffect(() => {
    const g = new Date().getDay();
    setMark(15 + (g === 0 ? 6 : g - 1));
  }, []);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-bold text-primary-dark">診療カレンダー</h3>
        <span className="text-xs font-bold text-ink/60">‹ 2027年11月 ›</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px]">
        {["月", "火", "水", "木", "金", "土", "日"].map((w, i) => (
          <div key={w} className={`font-bold ${i === 5 ? "text-[#2f6fb5]" : i === 6 ? "text-[#c0392b]" : "text-ink/50"}`}>{w}</div>
        ))}
        {CAL.map((c) => (
          <div key={c.d} className={`min-h-[42px] rounded-lg px-0.5 py-1 leading-tight ${CAL_CLS[c.k]} ${c.d === mark ? "outline outline-2 outline-primary" : ""}`}>
            <b className="block text-[13px]">{c.d}</b>
            <span className="block text-[9px] font-bold">{c.s}</span>
            {"e" in c && c.e && <span className="block text-[9px] font-bold">{c.e}</span>}
          </div>
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-ink/60">
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#f08c2e]" />けが外来の日（土日の一部。時間は日によってちがいます）</span>
        <span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-[#ffe7dc]" />休診</span>
      </p>
    </div>
  );
}

/* ---------- 本日の状態（診療時間とカレンダーから自動で出す。スタッフの操作なし） ----------
   月〜金 午前8:30〜12:30・午後15:00〜18:30（水曜は16:00〜19:30）、受付は終了の15分前まで。土日祝は休診（けが外来の日はカレンダーで）。
   待ち目安は見本の固定値。本番は CLINICS か受付の操作から取り、更新から30分たったら自動で消す（2026-12-14 Muse案） */
type Slot = { open: number; last: number; label: string };
const hm = (h: number, m: number) => h * 60 + m;
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
function slotsOf(dow: number): Slot[] {
  if (dow === 0 || dow === 6) return [];
  const pm = dow === 3 ? { open: hm(16, 0), last: hm(19, 15) } : { open: hm(15, 0), last: hm(18, 15) };
  return [{ open: hm(8, 30), last: hm(12, 15), label: "午前" }, { ...pm, label: "午後" }];
}
const WD = ["日", "月", "火", "水", "木", "金", "土"];
function TodayStatus() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return <div className="-mt-4 relative z-10 h-[330px] rounded-2xl bg-white shadow-card" />;
  const t = now.getHours() * 60 + now.getMinutes();
  const slots = slotsOf(now.getDay());
  const open = slots.find((s) => t >= s.open && t <= s.last);
  const next = slots.find((s) => t < s.open);
  let head: string;
  let tone: "on" | "wait" | "off";
  if (open) {
    head = `${open.label} 受付中（最終受付 ${fmt(open.last)}）`;
    tone = "on";
  } else if (next) {
    head = `${next.label}は ${fmt(next.open)} から（最終受付 ${fmt(next.last)}）`;
    tone = "wait";
  } else {
    let d = new Date(now);
    do d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    while (slotsOf(d.getDay()).length === 0);
    head = slots.length ? `本日の受付は終了しました。次は ${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）8:30 から` : `本日は休診です。次は ${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）8:30 から`;
    tone = "off";
  }
  const dot = tone === "on" ? "bg-[#22b35e] shadow-[0_0_0_5px_rgba(34,179,94,0.18)]" : tone === "wait" ? "bg-[#f0b42e]" : "bg-ink/30";
  return (
    <div className="-mt-4 relative z-10 rounded-2xl bg-white px-4 py-3 shadow-card">
      <p className="text-xs font-bold text-ink/50">本日 {now.getMonth() + 1}/{now.getDate()}（{WD[now.getDay()]}）の受付</p>
      <p className="mt-1 flex items-start gap-2">
        <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${dot}`} />
        <b className="text-base leading-snug">{head}</b>
      </p>
      {slots.length > 0 && (
        <p className="mt-1 pl-5 text-xs text-ink/55">
          受付時間　{slots.map((s) => `${s.label} ${fmt(s.open)}〜${fmt(s.last)}`).join("　")}
        </p>
      )}
      {slots.length === 0 && <p className="mt-1 pl-5 text-xs text-ink/55">土日の一部は夕方にけが外来を開きます（けが・やけど・きずの処置のみ。日と時間はカレンダーで）</p>}
      <Crowd />
    </div>
  );
}

/* ---------- いまの混み具合（2027-01-01 所長：家からも見られるように、トップの見えるところに） ----------
   本番は受付の実際の数字（待っている組数）を数秒ごとに出す。待ち時間（○分）は出さない（約束しない決まり）。
   熱のある方はこの数に入れない（発熱の方の混み具合は、Web予約の発熱の方用の枠の空きそのもの）。
   見本は固定の数字。本番では受付時間外は出さない。 */
const CROWD_LEVELS = ["空いている", "ふつう", "混んでいる"];
function Crowd() {
  const groups = 4; // 見本の数字
  const level = groups <= 2 ? 0 : groups <= 5 ? 1 : 2; // 0〜2組＝空いている、3〜5組＝ふつう、6組以上＝混んでいる（2027-01-01 所長決定）
  // 数えるのは、診察室1〜4の待機リストの合計（診療所内と車の中、家族は1組）。診察中・検査中・点滴中・お会計待ち・熱のある方は数えない
  return (
    <div className="relative mt-3 overflow-hidden border-t border-ink/10 pt-3">
      {/* 見本のしるし：本番と同じ見た目のまま、背景に薄く SAMPLE（2027-01-01 所長） */}
      <span aria-hidden className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-6xl font-black tracking-widest text-ink/[0.07] -rotate-12">SAMPLE</span>
      <p className="text-xs font-bold text-ink/50">いまの混み具合</p>
      <p className="mt-1 text-base">
        診察を待っている方 <b className="text-2xl text-primary-dark">{groups}</b> 組
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1 text-center text-xs font-bold">
        {CROWD_LEVELS.map((l, i) => (
          <span key={l} className={`rounded-full py-1 ${i === level ? "bg-primary text-white" : "bg-[#f4f8f5] text-ink/40"}`}>{l}</span>
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-ink/60">具合が悪いときは、混んでいても遠慮なくお越しください。</p>
      {/* 詳しい説明は押したときだけ開く（トップは簡単に。2027-01-01 所長） */}
      <details className="group mt-1 text-[11px] leading-relaxed text-ink/60">
        <summary className="relative inline-flex cursor-pointer list-none items-center gap-1 font-bold text-primary [&::-webkit-details-marker]:hidden">
          <span className="flex h-4 w-4 items-center justify-center rounded-full border border-primary text-[10px]">?</span>
          数え方
          <span className="transition-transform group-open:rotate-90" aria-hidden>›</span>
        </summary>
        <div className="relative mt-1 rounded-xl bg-[#f4f8f5] px-3 py-2">
          受付の実際の数字です。受付が済んで、診察室に呼ばれるのを待っている組の数です（車の中で待っている方も入ります。ご家族は1組）。診察中・検査中・お会計待ちの方と、熱のある方は入りません（
          <Link href="/blog/kansen-dousen-bunri" className="font-bold text-primary underline underline-offset-2">熱のある方とは動線を分けています</Link>
          ）。
          <br />
          目安：0〜2組＝空いている、3〜5組＝ふつう、6組以上＝混んでいる
        </div>
      </details>
      <Link href="/preview/phone" className="relative mt-2 flex items-center justify-between rounded-xl bg-[#f4f8f5] px-3 py-2.5 text-sm font-bold text-primary-dark">
        番号をお持ちの方：呼び出し状況を見る <span aria-hidden>›</span>
      </Link>
    </div>
  );
}

function Hours() {
  const dot = <span className="text-lg text-primary">●</span>;
  // 今日の列に色を付ける（月=0〜金=4、土日=5）。まゆみ泌尿器科内科クリニックの「今日」の列を参考に
  const [today, setToday] = useState(-1);
  useEffect(() => {
    const g = new Date().getDay();
    setToday(g === 0 || g === 6 ? 5 : g - 1);
  }, []);
  const td = (i: number) => (i === today ? "bg-primary/10" : "");
  return (
    <div>
      <h3 className="text-base font-bold text-primary-dark">診療時間</h3>
      <table className="mt-3 w-full text-center text-sm">
        <thead>
          <tr className="text-xs text-ink/50">
            <th />
            {["月", "火", "水", "木", "金", "土日"].map((w, i) => (
              <th key={w} className={`py-1 align-bottom ${i === today ? "rounded-t-lg bg-primary/10 text-primary-dark" : ""}`}>
                {i === today && <span className="mx-auto mb-0.5 block w-fit rounded-full bg-primary px-1.5 text-[9px] leading-4 text-white">今日</span>}
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-ink/10">
            <th className="py-2 text-left text-xs leading-tight">午前<br /><span className="font-normal">8:30〜12:30</span></th>
            {[0, 1, 2, 3, 4].map((i) => <td key={i} className={td(i)}>{dot}</td>)}
            <td className={`text-xs font-bold text-[#f08c2e] ${td(5)}`}>※</td>
          </tr>
          <tr className="border-t border-ink/10">
            <th className="py-2 text-left text-xs leading-tight">午後<br /><span className="font-normal">15:00〜18:30</span></th>
            {[0, 1].map((i) => <td key={i} className={td(i)}>{dot}</td>)}
            <td className={`text-lg text-[#f08c2e] ${td(2)}`}>▲</td>
            {[3, 4].map((i) => <td key={i} className={td(i)}>{dot}</td>)}
            <td className={`text-xs font-bold text-[#f08c2e] ${td(5)}`}>※</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-[11px] leading-relaxed text-ink/60">▲ 水曜は16:00〜19:30　※ 土日はカレンダーのけが外来の日だけ（時間は日によってちがいます）　受付は終了の15分前まで　祝日休診</p>
    </div>
  );
}

/* ---------- 見本へのアンケート（3問・押すだけ。自由記述はLINEで） ---------- */
const QS: { k: "found" | "amount" | "want"; q: string; opts: [string, string | boolean][] }[] = [
  { k: "found", q: "受付・問診のボタンは、すぐ見つかりましたか？", opts: [["はい", true], ["いいえ", false]] },
  { k: "amount", q: "文字の量はどうでしたか？", opts: [["ちょうどいい", "just"], ["多い", "many"], ["少ない", "few"]] },
  {
    k: "want",
    q: "いちばん知りたい情報はどれですか？",
    opts: [["今の受付状況", "status"], ["診療時間・カレンダー", "hours"], ["症状から探す", "symptoms"], ["アクセス", "access"], ["その他", "other"]],
  },
];
const FB_KEY = "kibana-preview-feedback";

function PreviewFeedback() {
  const [a, setA] = useState<Record<string, string | boolean>>({});
  const [done, setDone] = useState(false);
  useEffect(() => setDone(localStorage.getItem(FB_KEY) === "1"), []);
  const ready = QS.every((q) => q.k in a);
  const send = () => {
    const device = window.matchMedia("(min-width: 1024px)").matches ? "pc" : "mobile";
    fetch("/api/preview-feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ found: a.found, amount: a.amount, want: a.want, device }),
    }).catch(() => {});
    localStorage.setItem(FB_KEY, "1");
    setDone(true);
  };
  return (
    // 囲いは緑の太い枠＋「お願い」の札＋薄い黄色（2026-12-13 所長決定。黄色と黒のしまは不安に見えるので使わない）
    <section className="relative mt-10 rounded-[1.75rem] border-[3px] border-primary bg-[#fffbe6] p-5 pt-7 shadow-card sm:p-7 sm:pt-8">
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white shadow-soft">お願い</span>
      <h2 className="text-center text-base font-bold text-primary-dark">この見本、どうでしたか？</h2>
      {done ? (
        <p className="mt-3 text-center text-sm leading-relaxed text-ink/70">
          ありがとうございます。開所後のホームページづくりに生かします。
          <br />
          ほかにお気づきのことは <Link href="/line" className="font-bold text-primary underline">公式LINE</Link> でお聞かせください。
        </p>
      ) : (
        <>
          <p className="mt-1 text-center text-xs text-ink/55">押すだけの3問です（お名前などは記録しません）</p>
          <div className="mt-4 grid gap-5 lg:grid-cols-3">
            {QS.map((q, i) => (
              <div key={q.k}>
                <p className="text-sm font-bold">{i + 1}. {q.q}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {q.opts.map(([label, v]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setA((o) => ({ ...o, [q.k]: v }))}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-bold ${a[q.k] === v ? "border-primary bg-primary text-white" : "border-primary/25 bg-white text-primary-dark"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={send}
            className="mx-auto mt-5 block w-full max-w-xs rounded-full bg-primary py-3 font-bold text-white disabled:opacity-40"
          >
            送る
          </button>
        </>
      )}
    </section>
  );
}

// メニューの中身。所長ブログは主画面に置かず、ここからたどる（受付・問診を主役にする。2026-12-13 Muse案）
// ページの最後の入口は、よく使う順（診療時間・アクセス・初めての方へを上に。2026-12-14 Muse案）
const MENU_BOTTOM = ["診療時間", "アクセス", "初めての方へ", "診療案内", "症状から探す", "病気について調べる", "スマホで見る呼び出し状況", "よくある質問", "所長ブログ", "採用情報"];
const MENU = ["初めての方へ", "診療案内", "症状から探す", "病気について調べる", "診療時間", "所長ブログ", "よくある質問", "アクセス", "スマホで見る呼び出し状況", "採用情報"];

function Preview() {
  const [menu, setMenu] = useState(false);
  // メニューに気づいてもらうための吹き出し。一度メニューを開いたら、この端末では出さない（2026-12-14 所長：押すまで気づかなかった）
  const [hint, setHint] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setHint(localStorage.getItem("kibana-preview-menu-seen") !== "1");
    // 下へ読み進めたら吹き出しを薄くする（消すのは「メニューを開く」か「×」だけ。2026-12-14 Muse案）
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const toggleMenu = () => {
    setMenu((m) => !m);
    if (hint) {
      setHint(false);
      localStorage.setItem("kibana-preview-menu-seen", "1");
    }
  };
  return (
    <div className="min-h-screen bg-cream pb-20 text-ink sm:pb-0">
      <div className="bg-ink py-1.5 text-center text-[11px] font-bold text-white">見本（開所後のイメージ）・写真や日付は仮です</div>

      {/* ヘッダー：スマホはロゴと電話だけ */}
      <header className="sticky top-0 z-20 border-b border-ink/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <img src="/logo-emblem.png" alt="" className="h-10 w-auto" />
          <div className="leading-tight">
            <p className="text-base font-bold text-primary-dark sm:text-lg">木花のむら診療所</p>
            <p className="text-[11px] text-ink/60">内科・外科・小児科</p>
          </div>
          <nav className="ml-auto hidden gap-6 text-sm font-bold text-ink/70 lg:flex">
            <a>初めての方へ</a><a>診療案内</a><a>症状から探す</a><a>アクセス</a>
          </nav>
          <a className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary-dark lg:ml-4 lg:w-auto lg:px-4 lg:font-bold" aria-label="電話">
            <svg viewBox="0 0 24 24" className="h-5 w-5" {...ICON}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>
            <span className="hidden lg:ml-2 lg:inline">0985-XX-XXXX</span>
          </a>
          <div className="relative">
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={menu}
              className="flex h-12 w-14 flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-primary/40 bg-accent text-primary-dark"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" {...ICON}>
                <path d={menu ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
              <span className="text-[10px] font-bold leading-none">{menu ? "閉じる" : "メニュー"}</span>
            </button>
            {hint && !menu && (
              <div className={`absolute right-0 top-[calc(100%+10px)] z-30 flex w-max items-center rounded-xl bg-ink text-xs font-bold leading-snug text-white shadow-card transition-opacity ${scrolled ? "opacity-40" : "opacity-100"}`}>
                <span className="absolute -top-1.5 right-5 h-3 w-3 rotate-45 bg-ink" aria-hidden />
                <button type="button" onClick={toggleMenu} className="py-2 pl-3 pr-1 text-left">
                  診療案内・所長ブログなどは、ここから
                </button>
                <button
                  type="button"
                  aria-label="閉じる"
                  onClick={() => {
                    setHint(false);
                    localStorage.setItem("kibana-preview-menu-seen", "1");
                  }}
                  className="flex h-9 w-9 items-center justify-center text-base text-white/80"
                >
                  ×
                </button>
              </div>
            )}
          </div>
        </div>
        {menu && (
          <nav className="border-t border-ink/5 bg-white">
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 py-4 sm:grid-cols-3 lg:grid-cols-5">
              {MENU.map((m) => (
                <li key={m}>
                  <a href={m.startsWith("スマホで見る") ? "/preview/phone" : undefined} onClick={toggleMenu} className="flex items-center justify-between rounded-xl bg-[#f4f8f5] px-4 py-3 text-sm font-bold text-primary-dark">
                    {m} <span aria-hidden>›</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* 最初の画面は「今日の受付案内板」（2026-12-14 Muse案・所長承認）。写真は細い帯にして、受付の状態とボタンを上に */}
      <section className="relative">
        <img src="/blog/kibana-landscape.jpg" alt="" className="h-32 w-full object-cover sm:h-48" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <p className="absolute bottom-6 left-4 right-4 mx-auto max-w-6xl text-lg font-bold leading-snug text-white drop-shadow sm:text-2xl">
          何科か迷ったら、まず相談を。
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <TodayStatus />

        {/* 受付・問診はふだんはLINEから。LINEをお持ちでない方だけ、文字のリンクで受付・問診のページへ直接（2026-12-13 所長）。
            電話を同じ大きさで並べる（急ぐ方・LINEを使わない方を止めない。2026-12-14 Muse案）。
            順番はLINEで知らせず、診療所内のサイネージ（スマホでも見られる）で確かめてもらう */}
        <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 sm:mx-auto sm:max-w-lg">
          <a className="flex items-center justify-center gap-2 rounded-2xl bg-line py-4 text-center text-base font-bold text-white shadow-soft sm:text-lg">
            <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor"><path d="M12 2C6.48 2 2 5.69 2 10.23c0 4.07 3.58 7.48 8.41 8.12.33.07.78.22.89.5.1.26.07.66.03.92l-.14.86c-.04.26-.2 1.01.89.55 1.09-.46 5.86-3.45 8-5.91 1.47-1.62 2.18-3.27 2.18-5.04C22 5.69 17.52 2 12 2Z" /></svg>
            LINEで受付・問診
          </a>
          <a className="flex w-24 flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-primary/40 bg-white text-sm font-bold text-primary-dark shadow-soft">
            <svg viewBox="0 0 24 24" className="h-6 w-6" {...ICON}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>
            電話
          </a>
        </div>
        <p className="mt-2 text-center text-sm">
          <a className="font-bold text-primary-dark underline underline-offset-4">LINEをお持ちでない方はこちら</a>
        </p>
        <p className="mt-1 text-center text-xs text-ink/60">準備が整った方から、診察室へご案内します</p>

        {/* 来所のしかたが変わる症状だけを上に（病気の目次ではなく受診の入口。押すとその受付・問診へ。2026-12-14 Muse案） */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-primary-dark">次の方は、受付のしかたが変わります</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ROUTES.map((r) => (
              <a key={r.label} className={`flex items-center gap-2 rounded-2xl px-3 py-4 shadow-soft ${r.hot ? "bg-[#f08c2e] text-white" : "border-2 border-primary/25 bg-white text-primary-dark"}`}>
                <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" {...ICON}><path d={r.d} /></svg>
                <span className="min-w-0 leading-tight">
                  <b className="block text-sm">{r.label}</b>
                  <span className={`block text-[11px] ${r.hot ? "text-white/90" : "text-ink/60"}`}>{r.sub}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 短い入口を1行ずつ */}
        <ul className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white px-4 text-sm font-bold text-primary-dark shadow-card">
          <li><a className="flex items-center justify-between py-3">駐車場32台・住所・地図 <span aria-hidden>›</span></a></li>
          <li><a className="flex items-center justify-between py-3">再診・予約の変更・検査結果 <span aria-hidden>›</span></a></li>
          <li><a className="flex items-center justify-between py-3">診療時間・カレンダー・所長ブログ <span aria-hidden>›</span></a></li>
        </ul>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-primary-dark">
          {["CT・内視鏡", "駐車場32台", "隣に調剤薬局"].map((t) => (
            <span key={t} className="rounded-full border border-primary/30 bg-white px-3 py-1">{t}</span>
          ))}
        </div>

        {/* スマホで見る呼び出し状況・発熱外来の到着受付（2026-12-14 所長。2027-01-01 Wi-Fiの案内はやめ、ふだんの通信で開く形に） */}
        <section className="mt-6 rounded-[1.75rem] border-2 border-primary/30 bg-white p-5 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-primary-dark">
              <svg viewBox="0 0 24 24" className="h-7 w-7" {...ICON}><path d="M7 2.5h10a1.5 1.5 0 011.5 1.5v16a1.5 1.5 0 01-1.5 1.5H7A1.5 1.5 0 015.5 20V4A1.5 1.5 0 017 2.5zM10.5 18.5h3" /></svg>
            </span>
            <div>
              <h2 className="text-base font-bold text-primary-dark">スマホで見る呼び出し状況</h2>
              <p className="text-xs font-bold text-[#b34a1a]">ホームページと公式LINEのボタンから開けます</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">
            車の中でも、スマホで呼び出しの順番が分かります。熱のある方は、車の中から到着をお知らせできます。
          </p>
          <div className="mt-4 grid gap-2">
            <Link href="/preview/phone" className="flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white">
              呼び出し状況・発熱外来の到着受付 <span aria-hidden>›</span>
            </Link>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* そのほかの症状（絵と短い言葉だけ）。来所のしかたは通常どおり */}
          <section>
            <h2 className="text-base font-bold text-primary-dark">そのほかの症状・ご相談</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TILES.map((t) => <Tile key={t.label} {...t} />)}
            </div>
            <a className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-primary/30 bg-white px-5 py-4 text-primary-dark shadow-soft">
              <span className="min-w-0">
                <b className="block text-base">はじめての方へ</b>
                <span className="block text-xs text-ink/60">受付からお会計までの流れ</span>
              </span>
              <span className="ml-auto text-xl" aria-hidden>›</span>
            </a>
          </section>

          {/* PCでは受付時間とカレンダーを並べる。スマホは下に */}
          <section className="grid gap-6 rounded-[1.75rem] bg-white p-5 shadow-card sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Hours />
            <Calendar />
          </section>
        </div>

        <section className="mt-6 grid gap-4 sm:grid-cols-2">
          <a className="flex items-center gap-4 rounded-[1.75rem] bg-white p-4 shadow-card">
            <img src="/director.png" alt="" className="h-20 w-16 rounded-xl object-cover object-top" />
            <div>
              <p className="text-xs font-bold text-primary">所長</p>
              <p className="text-base font-bold">野村信介</p>
              <p className="text-xs text-ink/60">外科専門医・消化器外科専門医</p>
            </div>
            <span className="ml-auto text-primary" aria-hidden>›</span>
          </a>
          <a className="flex items-center gap-4 rounded-[1.75rem] bg-white p-4 shadow-card">
            <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent text-primary-dark">
              <svg viewBox="0 0 24 24" className="h-8 w-8" {...ICON}><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
            </span>
            <div>
              <p className="text-xs font-bold text-primary">アクセス</p>
              <p className="text-base font-bold">宮崎市熊野5233-2</p>
              <p className="text-xs text-ink/60">駐車場32台・隣に調剤薬局</p>
            </div>
            <span className="ml-auto text-primary" aria-hidden>›</span>
          </a>
        </section>

        {/* ページの最後にもメニューと同じ入口を並べる（右上のメニューに気づかなくても、たどれるように） */}
        <section className="mt-8">
          <h2 className="text-base font-bold text-primary-dark">ほかの情報</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {MENU_BOTTOM.map((m) => (
              <li key={m}>
                <a href={m.startsWith("スマホで見る") ? "/preview/phone" : undefined} className="flex items-center justify-between rounded-xl bg-white px-5 py-4 text-base font-bold text-primary-dark shadow-card sm:px-4 sm:py-3 sm:text-sm">
                  {m} <span aria-hidden>›</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <PreviewFeedback />
        <p className="mt-6 pb-10 text-center text-xs text-ink/50">これは開所後のホームページの見本です。写真や日付は仮です。</p>
      </div>

      {/* スマホの下の固定ボタン：3つだけ */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-ink/10 bg-white text-center text-xs font-bold sm:hidden">
        <a className="flex flex-col items-center gap-1 bg-line py-2.5 text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M12 2C6.48 2 2 5.69 2 10.23c0 4.07 3.58 7.48 8.41 8.12.33.07.78.22.89.5.1.26.07.66.03.92l-.14.86c-.04.26-.2 1.01.89.55 1.09-.46 5.86-3.45 8-5.91 1.47-1.62 2.18-3.27 2.18-5.04C22 5.69 17.52 2 12 2Z" /></svg>LINEで受付・問診
        </a>
        <a className="flex flex-col items-center gap-1 py-2.5 text-primary-dark">
          <svg viewBox="0 0 24 24" className="h-6 w-6" {...ICON}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>電話
        </a>
        <a className="flex flex-col items-center gap-1 py-2.5 text-primary-dark">
          <svg viewBox="0 0 24 24" className="h-6 w-6" {...ICON}><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>アクセス
        </a>
      </nav>
    </div>
  );
}
