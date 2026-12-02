"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 採用テスト（選択式・現場スタイル確認シート）の受験画面。
 * パスワードを入れると、サーバー（app/api/recruit-check）経由で Supabase から問題文が届く（問題文はこのコードに置かない）。
 * 1問ずつ・戻れない・制限25分。選択肢の並びは毎回入れ替え、記録は元の記号（A〜D）と、その問題にかかった秒数で残す。
 */

type Question = { q: string; text: string; choices: string[] };
type Phase = "start" | "test" | "end";

const LIMIT = 1500;

function shuffle<T>(list: T[]): T[] {
  const a = list.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
}

async function post(body: Record<string, unknown>) {
  const res = await fetch("/api/recruit-check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json().catch(() => ({}));
}

const START_ERRORS: Record<string, string> = {
  invalid: "パスワードが違うか、有効期限が過ぎています。お知らせしたパスワードをもう一度お確かめください。",
  used: "このパスワードは、すでに使われています。ご不明な点は、ご連絡をいただいた窓口へお問い合わせください。",
  busy: "入力が続いたため、しばらく時間をおいてからお試しください。",
  error: "ただいまつながりにくくなっています。少し時間をおいてお試しください。",
};

export default function RecruitCheckClient() {
  const [phase, setPhase] = useState<Phase>("start");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const [picked, setPicked] = useState<number | null>(null);
  const [left, setLeft] = useState(LIMIT);
  const session = useRef<string>("");
  const startedAt = useRef(0);
  const shownAt = useRef(0);
  const finished = useRef(false);

  // 受験中に画面を閉じようとしたら確かめる
  useEffect(() => {
    if (phase !== "test") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  async function finish() {
    if (finished.current) return;
    finished.current = true;
    setPhase("end");
    await post({ action: "finish", session: session.current }).catch(() => {});
  }

  // 残り時間（0になったら、そこまでの回答で終了）
  useEffect(() => {
    if (phase !== "test") return;
    const id = setInterval(() => {
      const rest = Math.max(0, LIMIT - Math.floor((Date.now() - startedAt.current) / 1000));
      setLeft(rest);
      if (rest === 0) finish();
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  function showQuestion(i: number) {
    setIndex(i);
    setOrder(shuffle([0, 1, 2, 3]));
    setPicked(null);
    shownAt.current = performance.now();
    window.scrollTo(0, 0);
  }

  async function start() {
    if (busy || !password.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const data = await post({ action: "start", password });
      if (data.status === "ok" && Array.isArray(data.questions) && data.questions.length) {
        session.current = data.session;
        startedAt.current = Date.now();
        setQuestions(data.questions);
        setPhase("test");
        showQuestion(0);
      } else {
        setMessage(START_ERRORS[data.status] ?? START_ERRORS.error);
      }
    } catch {
      setMessage(START_ERRORS.error);
    } finally {
      setBusy(false);
    }
  }

  async function next() {
    if (picked === null || busy) return;
    setBusy(true);
    const q = questions[index];
    const seconds = Math.round((performance.now() - shownAt.current) / 100) / 10;
    const answer = { action: "answer", session: session.current, q: q.q, choice: "ABCD"[picked], seconds, order: index + 1 };
    // 回線が一瞬切れても失くさないよう、1回だけ送り直す
    const sent = await post(answer).catch(() => post(answer).catch(() => ({})));
    setBusy(false);
    if (sent?.status === "closed") return finish();
    if (index + 1 < questions.length) showQuestion(index + 1);
    else finish();
  }

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const q = questions[index];

  return (
    <div className="min-h-screen bg-cream px-4 py-6 text-ink">
      <div className="mx-auto max-w-xl">
        {phase === "start" && (
          <section className="rounded-3xl bg-surface p-6 shadow-soft ring-1 ring-ink/10">
            <p className="text-xs text-ink/60">木花のむら総合診療所　採用選考</p>
            <h1 className="mt-1 text-xl font-bold text-primary-dark">現場スタイル確認シート</h1>
            <p className="mt-2 text-[15px] leading-relaxed">
              お仕事の場面で、あなたがふだんどう動くかをうかがう選択式のシートです。面接の参考にします。
            </p>
            <ul className="mt-4 divide-y divide-dashed divide-ink/15 text-[15px] leading-relaxed">
              <li className="py-2">● 全50問・制限時間は<b>25分</b>です（1問30秒ほどが目安）。</li>
              <li className="py-2">● 正解・不正解はありません。<b>ふだんのご自分にいちばん近いもの</b>を1つ選んでください。</li>
              <li className="py-2">● 1問ずつ進みます。<b>前の問題には戻れません。</b></li>
              <li className="py-2">● パスワードは<b>1回だけ</b>使えます。途中で画面を閉じると、そこで終了になります。</li>
              <li className="py-2">● 静かな場所で、時間に余裕のあるときに始めてください。</li>
            </ul>
            <label htmlFor="pw" className="mt-5 block text-sm text-ink/70">お知らせしたパスワード</label>
            <input
              id="pw"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && start()}
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="例：K7M4-Q2XP"
              className="mt-2 w-full rounded-xl border border-ink/20 px-4 py-3 text-lg tracking-wider"
            />
            {message && <p className="mt-3 rounded-xl bg-[#fbe9e4] px-4 py-3 text-sm text-[#9a3a26]">{message}</p>}
            <button
              type="button"
              onClick={start}
              disabled={busy || !password.trim()}
              className="mt-5 w-full rounded-full bg-primary py-4 text-base font-bold text-white disabled:opacity-50"
            >
              {busy ? "確認しています…" : "はじめる（25分のタイマーが始まります）"}
            </button>
          </section>
        )}

        {phase === "test" && q && (
          <section>
            <div className="mb-2 flex items-center justify-between text-sm text-ink/70">
              <span>{index + 1} / {questions.length}</span>
              <span className={`rounded-full px-3 py-1 font-bold ${left <= 180 ? "bg-[#fbe9e4] text-[#9a3a26]" : "bg-accent/60 text-primary-dark"}`}>
                残り {mm}:{ss}
              </span>
            </div>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full bg-primary" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
            </div>
            <div className="rounded-3xl bg-surface p-5 shadow-soft ring-1 ring-ink/10">
              <p className="text-xs font-bold tracking-wider text-primary">問{index + 1}</p>
              <p className="mt-1 text-lg font-bold leading-relaxed">{q.text}</p>
              <div className="mt-3 space-y-2.5">
                {order.map((k) => (
                  <button
                    key={`${q.q}-${k}`}
                    type="button"
                    onClick={() => setPicked(k)}
                    className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[15px] leading-relaxed ${
                      picked === k ? "border-primary bg-accent/40" : "border-ink/10 bg-white"
                    }`}
                  >
                    <span className={`mt-1 h-5 w-5 shrink-0 rounded-full border-2 ${picked === k ? "border-primary bg-primary shadow-[inset_0_0_0_3px_white]" : "border-ink/25"}`} />
                    <span>{q.choices[k]}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                disabled={picked === null || busy}
                className="mt-5 w-full rounded-full bg-primary py-4 text-base font-bold text-white disabled:opacity-40"
              >
                {index + 1 < questions.length ? "次へ" : "回答を送る"}
              </button>
              <p className="mt-3 text-xs text-ink/60">選んだあとに「次へ」を押すと、次の問題に進みます（戻れません）。</p>
            </div>
          </section>
        )}

        {phase === "end" && (
          <section className="rounded-3xl bg-surface p-8 text-center shadow-soft ring-1 ring-ink/10">
            <p className="text-5xl text-primary">✓</p>
            <h1 className="mt-3 text-xl font-bold text-primary-dark">おつかれさまでした</h1>
            <p className="mt-3 text-[15px] leading-relaxed">
              回答を受け付けました。この画面は閉じてかまいません。
              <br />
              面接の日にお会いできるのを楽しみにしています。
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
