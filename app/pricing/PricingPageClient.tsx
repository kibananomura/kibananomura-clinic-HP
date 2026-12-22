"use client";

import Link from "next/link";
import FadeIn from "../components/FadeIn";
import SectionHeading from "../components/SectionHeading";
import { SoftBlob, Blossom } from "../components/Decor";
import { useSite } from "../lib/site";
import { INSURANCE_COPAY } from "../lib/insurance-copay";import { SELFPAY_MENU_OPEN } from "../lib/selfpay-data";


const LABELS = {
  ja: { overview: "治療の内容", price: "標準的な費用", risks: "主なリスク・副作用", approval: "未承認医薬品等・適応外使用について" },
  en: { overview: "Treatment overview", price: "Standard cost (Japanese yen)", risks: "Main risks & side effects", approval: "Unapproved drugs / off-label use" },
} as const;


/**
 * 料金が決まるまで、自費診療の「準備中」の行は出さない（2026-12-16 所長指示）。
 * 医療広告の限定解除は「内容・費用・リスク」がそろって成り立つため。予防接種（広告できる事項）は出す。
 * scripts/gen-chat-site-text.mjs でもチャットボットの参照から同じ行を外している。
 */
function isHiddenSelfPayRow(groupTitle: string, item: { name: string; price: string; approval?: string }) {
  const selfPay = isSelfPayGroup(groupTitle);
  const pending = item.price.startsWith("準備中") || item.price.startsWith("Coming soon");
  const vaccine = /ワクチン|予防接種|vaccin/i.test(item.name);
  // 2026-12-19：2027年8月ごろまでは、料金が決まっている自費の治療（approval のある行）も出さない。診断書などの文書料と予防接種は出す
  const treatmentClosed = !SELFPAY_MENU_OPEN && !!item.approval;
  return selfPay && !vaccine && (pending || treatmentClosed);
}

function isSelfPayGroup(groupTitle: string) {
  return groupTitle === "自費診療" || groupTitle === "Self-pay care";
}

const SELFPAY_NOTICE = {
  ja: "自費診療（保険がきかない診療）も行う予定です。メニューと料金は、2027年8月ごろにこのページでご案内します。",
  en: "We also plan to offer self-pay care (treatment not covered by insurance). The menu and prices will be posted on this page around August 2027.",
} as const;

export default function PricingPageClient() {
  const { t, lang } = useSite();
  const labels = LABELS[lang];

  return (
    <section className="section-pad relative overflow-hidden bg-accent/60 page-top">
      <SoftBlob className="absolute -left-24 top-24 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -right-20 bottom-16 h-72 w-72 bg-primary/10" />
      <Blossom className="absolute right-8 top-12 hidden h-9 w-9 opacity-70 sm:block" />

      <div className="container-page relative">
        <FadeIn>
          <SectionHeading eyebrow={t.pricing.eyebrow} title={t.pricing.heading} as="h1" />
        </FadeIn>

        <FadeIn delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] leading-relaxed text-ink/75">
            {t.pricing.intro}
          </p>
        </FadeIn>

        {/* 開所前のお知らせ：料金は仕入れの費用しだいで変わることがある（2026-12-16 所長指示） */}
        <FadeIn delay={0.06} className="mx-auto mt-6 max-w-3xl">
          <div role="note" className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-5 py-4 text-ink">
            <p className="text-[15px] font-bold">{t.pricing.prelaunchNotice.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">{t.pricing.prelaunchNotice.body}</p>
          </div>
        </FadeIn>

        {/* 保険診療の自己負担（1〜3割・子ども医療費・生活保護）のページへ */}
        <FadeIn delay={0.07} className="mx-auto mt-8 max-w-3xl">
          <Link
            href="/insurance"
            className="flex items-center justify-between gap-3 rounded-2xl bg-accent/70 px-5 py-4 text-sm font-bold text-primary-dark transition-colors hover:bg-accent"
          >
            {INSURANCE_COPAY[lang].linkLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </FadeIn>

        <div className="mx-auto mt-10 max-w-3xl space-y-6">
          {t.pricing.groups.map((group, gi) => (
            <FadeIn key={group.title} delay={gi * 0.08}>
              <div className="overflow-hidden rounded-3xl bg-surface/90 shadow-card">
                <h2 className="border-b border-accent bg-accent/50 px-6 py-4 text-lg font-bold text-primary-dark">
                  {group.title}
                </h2>
                {!SELFPAY_MENU_OPEN && isSelfPayGroup(group.title) && (
                  <p className="border-b border-accent px-6 py-4 text-[15px] leading-relaxed text-ink/80">
                    {SELFPAY_NOTICE[lang]}
                  </p>
                )}
                <ul className="divide-y divide-accent">
                  {group.items.filter((item) => !isHiddenSelfPayRow(group.title, item)).map((item) =>
                    item.overview || item.risks || item.approval ? (
                      <li key={item.name}>
                        <details className="group px-6 py-4">
                          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-1 [&::-webkit-details-marker]:hidden">
                            <span className="text-[15px] text-ink/85">
                              {item.name}
                              <span className="ml-2 inline-block text-xs text-primary-dark/60 transition-transform group-open:rotate-180">
                                ▾
                              </span>
                            </span>
                            <span className="min-w-0 text-sm font-bold text-primary-dark">
                              {item.price}
                            </span>
                          </summary>
                          <dl className="mt-3 space-y-2 rounded-2xl bg-accent/30 p-4 text-sm leading-relaxed text-ink/80">
                            {item.overview && (
                              <div>
                                <dt className="font-bold text-primary-dark">{labels.overview}</dt>
                                <dd className="mt-0.5">{item.overview}</dd>
                              </div>
                            )}
                            <div>
                              <dt className="font-bold text-primary-dark">{labels.price}</dt>
                              <dd className="mt-0.5">{item.price}</dd>
                            </div>
                            {item.risks && (
                              <div>
                                <dt className="font-bold text-primary-dark">{labels.risks}</dt>
                                <dd className="mt-0.5">{item.risks}</dd>
                              </div>
                            )}
                            {item.approval && (
                              <div>
                                <dt className="font-bold text-primary-dark">{labels.approval}</dt>
                                <dd className="mt-0.5">{item.approval}</dd>
                              </div>
                            )}
                          </dl>
                        </details>
                      </li>
                    ) : (
                      <li
                        key={item.name}
                        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-4"
                      >
                        <span className="text-[15px] text-ink/85">{item.name}</span>
                        {/* 長い説明つきの料金はスマホで画面からはみ出すため、折り返せるようにする */}
                        <span className="max-w-full text-sm font-bold text-primary-dark">
                          {item.price}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-ink/65">
            {t.pricing.disclaimer}
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm">
            <Link href="/services" className="font-bold text-primary-dark underline underline-offset-2">
              {t.pricing.servicesLinkLabel}
            </Link>
          </p>
        </FadeIn>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark shadow-card transition-transform hover:scale-105"
          >
            <span aria-hidden="true">←</span>
            {t.common.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
