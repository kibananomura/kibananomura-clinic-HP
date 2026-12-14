"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";

// 見本の下のページも、合言葉を入れた端末だけで開く（/preview と同じ印を見る）
export default function Gate({ children }: { children: ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => setOk(localStorage.getItem("kibana-preview-ok") === "1"), []);
  if (ok === null) return <div className="min-h-screen bg-cream" />;
  if (!ok)
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream px-6 text-center">
        <p className="text-sm text-ink/70">
          このページは <Link href="/preview" className="font-bold text-primary underline">開所後のホームページ（先行公開）</Link> から開けます
        </p>
      </main>
    );
  return <>{children}</>;
}

export function SubHeader({ title }: { title: string }) {
  return (
    <>
      <div className="bg-ink py-1.5 text-center text-[11px] font-bold text-white">見本（開所後のイメージ）・Wi-Fiの名前や画面は仮です</div>
      <header className="sticky top-0 z-20 border-b border-ink/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <Link href="/preview" className="shrink-0 whitespace-nowrap text-sm font-bold text-primary-dark">‹ トップ</Link>
          <p className="truncate text-base font-bold text-primary-dark">{title}</p>
        </div>
      </header>
    </>
  );
}
