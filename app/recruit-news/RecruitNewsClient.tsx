"use client";

import { useState } from "react";

/**
 * 面接を受けた方へのお知らせ。HPの内容や方針を変えたとき、面接でお伝えしたことに関わる変更をここに載せる。
 * パスワード（名字のローマ字）を入れると、サーバー（app/api/recruit-news）経由で Supabase から本文が届く。
 */

type Post = { date: string; title: string; body: string };

export default function RecruitNewsClient() {
  const [password, setPassword] = useState("");
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function open(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/recruit-news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.status === "ok") setPosts(data.posts ?? []);
      else if (data.status === "busy") setMessage("入力の回数が多すぎます。1時間ほどあけて、もう一度お試しください。");
      else if (data.status === "invalid") setMessage("パスワードが違います。名字をローマ字で入れてください（例：yamada）。");
      else setMessage("いまページを開けません。時間をおいて、もう一度お試しください。");
    } catch {
      setMessage("通信できませんでした。電波のよいところで、もう一度お試しください。");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pb-24 pt-10 text-[#15241a]">
      <h1 className="text-2xl font-bold">面接を受けた方へのお知らせ</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[#3d4a41]">
        木花のむら診療所の採用面接を受けてくださった方へ。面接のあとに、ホームページの内容や診療所の方針を変えたとき、
        面接でお伝えしたことに関わるものをここでお知らせします。
      </p>

      {posts === null ? (
        <form onSubmit={open} className="mt-8 rounded-2xl border border-[#d9f2e1] bg-[#fafaf4] p-6">
          <label htmlFor="pw" className="block text-[15px] font-bold">パスワード</label>
          <p className="mt-1 text-sm text-[#3d4a41]">あなたの名字をローマ字で入れてください（例：山田さん → yamada）。</p>
          <input
            id="pw"
            type="password"
            autoComplete="off"
            autoCapitalize="none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-3 w-full rounded-lg border border-[#b9d8c3] bg-white px-4 py-3 text-lg"
          />
          <button
            type="submit"
            disabled={busy || password.trim().length < 2}
            className="mt-4 w-full rounded-full bg-[#1e8a4c] px-6 py-3 font-bold text-white disabled:opacity-50"
          >
            {busy ? "確認しています…" : "お知らせを見る"}
          </button>
          {message && <p className="mt-3 text-sm font-bold text-[#b3261e]">{message}</p>}
        </form>
      ) : (
        <section className="mt-8">
          {posts.length === 0 ? (
            <p className="text-[15px]">いまのところ、新しいお知らせはありません。</p>
          ) : (
            <ul className="space-y-6">
              {posts.map((p, i) => (
                <li key={i} className="rounded-2xl border border-[#d9f2e1] bg-white p-6 shadow-sm">
                  <p className="text-sm text-[#1e8a4c]">{p.date}</p>
                  <h2 className="mt-1 text-lg font-bold">{p.title}</h2>
                  <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed">{p.body}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-10 text-sm leading-relaxed text-[#3d4a41]">
            ご不明な点やご質問は、面接のご連絡に使ったメールか公式LINEでお気軽にどうぞ。
            このページは、面接を受けてくださった方だけにお知らせしています。ほかの方への共有はご遠慮ください。お知らせが届いているかを確かめるため、このページを開いた日時を記録しています。
          </p>
        </section>
      )}
    </main>
  );
}
