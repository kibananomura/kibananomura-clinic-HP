"use client";

import Image from "next/image";
import Link from "next/link";
import { useSite } from "../lib/site";
import {
  PATIENT_LINK_PAGE,
  getFooterHighlightLinks,
} from "../lib/patient-links";
import { BRAND } from "../lib/brand";
import LineLink from "./LineLink";
import { FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL } from "../lib/site-config";
import { SURVEY_FORM_URL, trackSurveyClick } from "../lib/survey";

export default function Footer() {
  const { t, lang } = useSite();
  const linkCopy = PATIENT_LINK_PAGE[lang];
  const highlightLinks = getFooterHighlightLinks(lang);

  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="group -ml-1 inline-block"
            aria-label={t.common.toTop}
          >
            <Image
              src="/logo-emblem.png"
              alt={BRAND[lang].logoEmblemAlt}
              width={303}
              height={268}
              className="h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-20"
            />
          </Link>
          <p className="mt-2 text-xs text-white/50">
            {BRAND[lang].withSub}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
            {t.footer.tagline}
          </p>
          <p className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
            {t.footer.badge}
          </p>
        </div>

        <nav aria-label={t.footer.menuHeading}>
          <h2 className="text-sm font-bold text-white">{t.footer.menuHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={linkCopy.footerHeading}>
          <h2 className="text-sm font-bold text-white">{linkCopy.footerHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {highlightLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/links"
                className="font-bold text-primary-light transition-colors hover:text-white"
              >
                {linkCopy.viewAll}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">
            {t.footer.deptHeading}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            {t.footer.deptItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="mt-7 text-sm font-bold text-white">
            {t.footer.snsHeading}
          </h2>
          <div className="mt-4 flex gap-3">
            <LineLink
              place="footer"
              aria-label={t.footer.lineAria}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-line"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 5.69 2 10.23c0 4.07 3.58 7.48 8.41 8.12.33.07.78.22.89.5.1.26.07.66.03.92l-.14.86c-.04.26-.2 1.01.89.55 1.09-.46 5.86-3.45 8-5.91 1.47-1.62 2.18-3.27 2.18-5.04C22 5.69 17.52 2 12 2Z" />
              </svg>
            </LineLink>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.facebookAria}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#1877F2]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.5V2h-3.4C10.4 2 9.6 4.8 9.6 6.5v2H7.5V12h2.1v10H14V12h3l.4-3.5H14Z" />
              </svg>
            </a>
            {INSTAGRAM_URL && (
            <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.instaAria}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            )}
            {YOUTUBE_URL && (
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={lang === "en" ? "YouTube channel" : "YouTubeチャンネル"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {BRAND[lang].copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-end">
            <Link href="/first-visit" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.firstVisitLabel}
            </Link>
            <Link href="/symptoms" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              症状から探す
            </Link>
            <Link href="/faq" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.faqLabel}
            </Link>
            <Link href="/contact" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.contactLabel}
            </Link>
            {/* 診療時間アンケートの入口（2026-12-17 所長承認。締め切り 2027年2月末を過ぎたら外す） */}
            {lang === "ja" && (
              <a
                href={SURVEY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSurveyClick("footer")}
                className="inline-block py-1.5 font-bold text-white/80 transition-colors hover:text-white"
              >
                診療時間アンケート（約1〜2分）
              </a>
            )}
            <Link href="/blog" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.blogLabel}
            </Link>
            <Link href="/kansen" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {lang === "en" ? "Infections in Miyazaki City (weekly)" : "宮崎市の感染症（毎週更新）"}
            </Link>
            <Link href="/news" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.newsLabel}
            </Link>
            <Link href="/about" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.aboutLabel}
            </Link>
            <Link href="/careers" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.careersLabel}
            </Link>
            <Link href="/privacy" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.privacyLabel}
            </Link>
            <Link href="/privacy#security" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.securityLabel}
            </Link>
            <Link href="/tokushoho" className="inline-block py-1.5 text-white/60 transition-colors hover:text-white">
              {t.footer.tokushohoLabel}
            </Link>
            <p>{t.footer.copyrightDept}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
