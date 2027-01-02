import Hero from "./components/Hero";
import SurveyBanner from "./components/SurveyBanner";
import KansenHomeStrip from "./components/KansenHomeStrip";
import Features from "./components/Features";
import Director from "./components/Director";
import PurposeBand from "./components/PurposeBand";
import Services from "./components/Services";
import Access from "./components/Access";
import BlogTeaser from "./components/BlogTeaser";
import RegisterCTA from "./components/RegisterCTA";
import { posts } from "./lib/blog";

// 新着順（posts は日付の古い順）。更新の多さが伝わるよう4本。サーバーで選んで、必要な項目だけ画面に渡す
const latestPosts = [...posts].reverse().slice(0, 4).map((p) => ({
  slug: p.slug,
  date: p.date,
  ja: { category: p.ja.category, title: p.ja.title, excerpt: p.ja.excerpt },
  en: { category: p.en.category, title: p.en.title, excerpt: p.en.excerpt },
}));

export default function Home() {
  return (
    <>
      <Hero />
      <SurveyBanner />
      <KansenHomeStrip />
      <PurposeBand />
      <Director />
      <BlogTeaser items={latestPosts} />
      <Services />
      <Features />
      <Access />
      <RegisterCTA />
    </>
  );
}
