"use client";

import Link from "next/link";
import FadeIn from "../components/FadeIn";
import SectionHeading from "../components/SectionHeading";
import { SoftBlob } from "../components/Decor";
import { useSite } from "../lib/site";
import { MATERIALS } from "../lib/materials-data";

export default function MaterialsClient() {
  const { t } = useSite();
  return (
    <article className="relative overflow-hidden bg-cream pb-24 page-top">
      <SoftBlob className="absolute -right-24 top-32 h-80 w-80 bg-sky/30" />
      <div className="container-page relative">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <SectionHeading eyebrow="印刷して使える" title="実用資料" as="h1" />
          </FadeIn>
          <FadeIn delay={0.03}>
            <p className="mt-6 text-center text-[15px] leading-relaxed text-ink/75">
              ご家庭で手元に置いておくと役立つ資料をまとめています。スマホで見ても、印刷しても使えます。資料はこれから少しずつ増やしていきます。
            </p>
          </FadeIn>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {MATERIALS.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/materials/${m.slug}`}
                  className="flex h-full flex-col rounded-[1.75rem] bg-surface/90 p-6 shadow-card transition-transform hover:scale-[1.02]"
                >
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-dark">{m.tag}</span>
                  <h2 className="mt-3 text-lg font-bold text-ink">{m.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{m.lead}</p>
                  <span className="mt-auto pt-4 text-sm font-bold text-primary">資料を開く →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xs leading-relaxed text-muted">
            資料は一般的な目安です。お子さんやご自身の体調で迷うときは、かかりつけ医などにご相談ください（当診療所は2027年10月1日開所予定です）。
          </p>
          <div className="mt-8 text-center">
            <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark shadow-card">
              {t.common.backHome}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
