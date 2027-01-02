"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSite } from "../lib/site";
import { OPEN_CHAT_EVENT } from "./chat-events";
import { trackLineClick } from "../lib/line-track";

/**
 * HP案内チャットボット「キバナビ」（右下のボタンから開くチャット窓）。
 * マスコット画像は public/kibanavi/（全身・丸い顔アイコン）。
 * 回答は /api/chat（app/lib/chatbot-server.ts）が、HP内の情報だけを根拠に作る。
 */

type Source = { title: string; url: string };
type Turn = { question: string; answer?: string; sources?: Source[]; error?: string };

const TEXT = {
  ja: {
    open: "キバナビに質問する",
    title: "AI案内係「キバナビ」",
    subtitle: "ホームページの情報からお答えします",
    close: "閉じる",
    notice:
      "キバナビはAIで、自動で回答します。内容に誤りがある場合もあります。お名前・連絡先などの個人情報や、詳しい症状は入力しないでください。ご質問と回答は、サービス改善のために記録しています。",
    privacy: "プライバシーポリシー",
    placeholder: "例：駐車場はありますか？",
    followUp: "続けて質問できます（例：もう少し詳しく）",
    send: "送信",
    thinking: "回答を作成しています…",
    sources: "詳しくはこちらのページで",
    greeting: "こんにちは、キバナビです。ホームページの情報から、当診療所のことをご案内します。",
    error: "うまくお答えできませんでした。時間をおいてお試しください。",
    examples: ["駐車場はありますか？", "熱があるときの受診方法は？", "胃カメラの前日は何時まで食べていい？"],
  },
  en: {
    open: "Ask Kibanavi",
    title: "Kibanavi, our AI guide",
    subtitle: "Answers from the information on this website",
    close: "Close",
    notice:
      "Kibanavi is an AI, and its answers are generated automatically and may contain mistakes. Please do not enter personal information such as your name or contact details, or detailed symptoms. Questions and answers are recorded to improve the service.",
    privacy: "Privacy policy",
    placeholder: "e.g. Is there parking?",
    followUp: "Ask a follow-up (e.g. Tell me more)",
    send: "Send",
    thinking: "Preparing an answer…",
    sources: "Read more on these pages",
    greeting: "Hi, I'm Kibanavi! I can guide you using the information on this website.",
    error: "Sorry, we couldn't answer that. Please try again later.",
    examples: ["Is there parking?", "How do I come in if I have a fever?", "When does the clinic open?"],
  },
};

const SOURCE_LINK_CLASS =
  "flex items-center justify-between gap-2 rounded-xl bg-surface px-3 py-2 font-bold text-primary-dark ring-1 ring-primary/20 transition-colors hover:bg-accent";

export default function ChatWidget() {
  const { lang } = useSite();
  const t = TEXT[lang];
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  // 会話ID：同じページで続けた質問を1つの会話として数えるため（ページを開き直すと変わる）
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, open]);

  // ページ内のボタン（ブログのご要望など）から窓を開けるようにする
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, openChat);
    // LINEリッチメニューなどから #kibanabi 付きで開いたら、チャット窓を開く
    const openByHash = () => {
      if (window.location.hash === "#kibanabi") setOpen(true);
    };
    openByHash();
    window.addEventListener("hashchange", openByHash);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, openChat);
      window.removeEventListener("hashchange", openByHash);
    };
  }, []);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || loading) return;
    setLoading(true);
    setQuestion("");
    // 会話のように続けて聞けるよう、答えが返ってきた直前のやり取り（3往復まで）を一緒に送る
    const history = turns
      .filter((turn) => turn.answer)
      .slice(-3)
      .map((turn) => ({ question: turn.question, answer: turn.answer }));
    setTurns((prev) => [...prev, { question: text }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, history, sessionId: (sessionIdRef.current ??= crypto.randomUUID()) }),
      });
      const data = await res.json().catch(() => ({}));
      setTurns((prev) =>
        prev.map((turn, i) =>
          i === prev.length - 1
            ? res.ok
              ? { ...turn, answer: data.answer, sources: data.sources }
              : { ...turn, error: data.error ?? t.error }
            : turn
        )
      );
    } catch {
      setTurns((prev) => prev.map((turn, i) => (i === prev.length - 1 ? { ...turn, error: t.error } : turn)));
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(question);
  }

  return (
    <>
      {!open && (
        <div className="fixed bottom-[6.5rem] right-4 z-[65] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
          <MiniVideo lang={lang} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-primary p-1.5 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105 sm:pr-4"
            aria-label={t.open}
          >
            <Image src="/kibanavi/kibanavi-face.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-white" />
            {/* スマホでは顔だけにして、本文の上にかぶる幅を小さくする（2027-01-01 所長指示） */}
            <span className="hidden sm:inline">{t.open}</span>
          </button>
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="fixed inset-x-3 bottom-[6.5rem] top-24 z-[70] flex flex-col overflow-hidden rounded-3xl bg-surface shadow-soft ring-1 ring-ink/10 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[600px] sm:max-h-[80vh] sm:w-[400px]"
        >
          <div className="flex items-center justify-between gap-3 bg-primary px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <Image src="/kibanavi/kibanavi-face.png" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full ring-2 ring-white" />
              <div>
                <p className="text-sm font-bold">{t.title}</p>
                <p className="text-xs text-white/85">{t.subtitle}</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="shrink-0 rounded-full px-2 text-lg leading-none" aria-label={t.close}>
              ×
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            <p className="rounded-2xl bg-accent/60 p-3 text-xs leading-relaxed text-ink/75">
              {t.notice}{" "}
              <Link href="/privacy" className="underline">
                {t.privacy}
              </Link>
            </p>

            {turns.length === 0 && (
              <div className="flex items-end gap-3">
                <Image src="/kibanavi/kibanavi.png" alt="キバナビ" width={360} height={440} className="h-32 w-auto shrink-0" />
                <p className="mb-2 rounded-2xl rounded-bl-sm bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink/85">{t.greeting}</p>
              </div>
            )}

            {turns.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {t.examples.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => ask(ex)}
                    className="rounded-full border border-primary/30 px-3 py-1.5 text-xs font-bold text-primary-dark transition-colors hover:bg-accent"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            )}

            {turns.map((turn, i) => (
              <div key={i} className="space-y-2">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-white">
                  {turn.question}
                </p>
                <div className="flex items-start gap-2">
                <Image src="/kibanavi/kibanavi-face.png" alt="キバナビ" width={32} height={32} className="mt-0.5 h-8 w-8 shrink-0 rounded-full" />
                <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink/85">
                  {turn.error ? (
                    <p className="text-red-700">{turn.error}</p>
                  ) : turn.answer ? (
                    <>
                      <p className="whitespace-pre-wrap">{turn.answer}</p>
                      {turn.sources && turn.sources.length > 0 && (
                        <div className="mt-2 border-t border-ink/10 pt-2 text-xs">
                          <p className="font-bold text-ink/60">{t.sources}</p>
                          <ul className="mt-1.5 space-y-1.5">
                            {turn.sources.map((s) => (
                              <li key={s.url}>
                                {/* よくある質問の各項目（/faq#faq-3 など）は、開いた状態で表示できるよう通常の遷移にする */}
                                {s.url.includes("#") ? (
                                  <a href={s.url} className={SOURCE_LINK_CLASS}>
                                    {s.title}
                                    <span aria-hidden="true">→</span>
                                  </a>
                                ) : (
                                  <Link href={s.url} className={SOURCE_LINK_CLASS} onClick={() => setOpen(false)}>
                                    {s.title}
                                    <span aria-hidden="true">→</span>
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-ink/50">{t.thinking}</p>
                  )}
                </div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-ink/10 p-3">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={300}
              placeholder={turns.some((turn) => turn.answer) ? t.followUp : t.placeholder}
              className="min-w-0 flex-1 rounded-full border border-ink/15 px-4 py-2.5 text-[16px] outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="shrink-0 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            >
              {t.send}
            </button>
          </form>
        </div>
      )}
    </>
  );
}

/**
 * 「キバナビに質問する」の右端（「する」）の上に置く小さな縦長の動画（所長のあいさつ、2026-12-25 所長指示。はじめは左隣、同日に「する」の上へ移した）。
 * - ボタンと一緒に画面の右下に固定（スクロールしても動かない）。邪魔にならないよう小さく
 * - 音なしで自動でくり返し再生。タップすると画面のまん中に、端末に合う大きさで広げて音つきで再生（×・外側・Escで戻る）
 * - 小窓の×で、このタブを閉じるまで隠す
 * - 動きを減らす設定の方には自動で再生しない（タップで再生）
 * - 動画は public/videos/（元は Drive「SNS下書き」の ClaudeCode版。開業支援チーム/scripts/make-face-short.py で作成）
 */
const MINI_VIDEO_HIDE_KEY = "kibana-mini-video-hidden";

// 日本語のページは日本語版、英語のページは英語版（2026-12-26 所長指示）
const MINI_VIDEO = {
  ja: {
    src: "/videos/shocho-aisatsu.mp4",
    poster: "/videos/shocho-aisatsu-poster.jpg",
    open: "所長のあいさつの動画（タップで大きくして音つきで再生します）",
    close: "動画を閉じる",
    dialog: "所長のあいさつの動画",
    shrink: "小さく戻す",
  },
  en: {
    src: "/videos/shocho-aisatsu-en.mp4",
    poster: "/videos/shocho-aisatsu-en-poster.jpg",
    open: "Greeting video from the Director (tap to enlarge and play with sound)",
    close: "Close the video",
    dialog: "Greeting video from the Director",
    shrink: "Make it small again",
  },
} as const;

function MiniVideo({ lang }: { lang: keyof typeof MINI_VIDEO }) {
  const mv = MINI_VIDEO[lang] ?? MINI_VIDEO.ja;
  const ref = useRef<HTMLVideoElement>(null);
  const bigRef = useRef<HTMLVideoElement>(null);
  const [closed, setClosed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // 動画（約1MB）は、ページの読み込みが終わって2秒たってから読み込む。それまでは静止画（poster）だけ（2027-01-02 スマホの表示を速くするため）
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      t = setTimeout(() => setReady(true), 2000);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      if (t) clearTimeout(t);
    };
  }, []);
  // サーバーでは出さず、ブラウザで「このタブで閉じていない」ときだけ出す
  const hiddenBefore = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem(MINI_VIDEO_HIDE_KEY) === "1",
    () => true
  );
  const hidden = closed || hiddenBefore;

  // 小窓：音なしでくり返し（動きを減らす設定の方には自動で再生しない）
  useEffect(() => {
    const v = ref.current;
    if (hidden || !v || !ready) return;
    if (expanded) {
      v.pause();
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, [hidden, expanded, ready]);

  // 拡大中：音つきで最初から。Esc で戻る。うしろのページは動かさない
  useEffect(() => {
    if (!expanded) return;
    const v = bigRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  if (hidden) return null;

  // 再生の回数を数える（日本語版・英語版を分けて。Supabase の line_clicks に place=video_ja_play など。2026-12-28 所長指示）
  // 小窓が出ただけでは数えない。タップして大きく再生したときと、最後まで見たときだけ
  const videoKey = lang === "en" ? "en" : "ja";
  function onOpen() {
    trackLineClick(`video_${videoKey}_play`);
    setExpanded(true);
  }

  function onClose() {
    ref.current?.pause();
    sessionStorage.setItem(MINI_VIDEO_HIDE_KEY, "1");
    setClosed(true);
  }

  return (
    <>
      <div className="relative h-[100px] w-14 shrink-0 overflow-hidden rounded-xl bg-ink/10 shadow-soft ring-2 ring-white sm:h-[142px] sm:w-20">
        <video
          ref={ref}
          src={ready ? mv.src : undefined}
          poster={mv.poster}
          muted
          loop
          playsInline
          preload="none"
          onClick={onOpen}
          className="h-full w-full cursor-pointer object-cover"
          aria-label={mv.open}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/55 text-white"
        >
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor">
            <path d="M4 2.5v11l9-5.5z" />
          </svg>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={mv.close}
          className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/55 text-xs leading-none text-white"
        >
          ×
        </button>
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={mv.dialog}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3"
        >
          {/* 画面に合わせて大きく：高さは画面の88%まで、幅は画面の92%まで（縦長9:16を保つ） */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black shadow-soft"
            style={{ height: "min(88svh, calc(92vw * 16 / 9))" }}
          >
            <video
              ref={bigRef}
              src={mv.src}
              poster={mv.poster}
              playsInline
              controls
              onEnded={() => trackLineClick(`video_${videoKey}_end`)}
              className="h-full w-full object-contain"
            />
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={mv.shrink}
              className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-xl leading-none text-white"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
