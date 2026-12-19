import type { MetadataRoute } from "next";
import { SYMPTOMS } from "./lib/symptoms-data";
import { DISEASES } from "./lib/diseases-data";
import { SELFPAY_ITEMS } from "./lib/selfpay-data";
import { generatedPosts } from "./lib/blog-data.generated";
import { BASE_URL } from "./lib/seo";
import { KANSEN_PAGES, latestWeek, updatedOf } from "./lib/kansen";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/pricing",
    "/faq",
    "/contact",
    "/about",
    "/director",
    "/careers",
    "/symptoms",
    "/diseases",
    "/diet-guidance",
    "/school-attendance",
    "/materials",
    "/materials/kodomo-netsu",
    "/blog",
    "/blog/topics",
    "/blog/upcoming",
    "/links",
    // /tokushoho・/privacy は noindex のためサイトマップに含めない
    "/first-visit",
    "/insurance",
    "/equipment",
    "/checkups",
    "/news",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }));

  const symptomRoutes: MetadataRoute.Sitemap = SYMPTOMS.map((entry) => ({
    url: `${BASE_URL}/symptoms/${entry.slug}`,
    lastModified: entry.lastReviewed,
  }));

  const diseaseRoutes: MetadataRoute.Sitemap = DISEASES.map((entry) => ({
    url: `${BASE_URL}/diseases/${entry.slug}`,
    lastModified: entry.lastReviewed,
  }));

  const blogRoutes: MetadataRoute.Sitemap = generatedPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    // 書き直した記事は updated の日付を出す（Google に直したことを伝える）
    lastModified: new Date((post.updated ?? post.date).replace(/\./g, "-")),
  }));

  const selfPayRoutes: MetadataRoute.Sitemap = SELFPAY_ITEMS.map((entry) => ({
    url: `${BASE_URL}/self-pay/${entry.slug}`,
    lastModified: entry.lastReviewed,
  }));

  // 感染症の流行状況は毎週書き直す。lastmod は最新の週のデータを書き直した日
  const kansenUpdated = new Date(updatedOf(latestWeek()));
  const kansenRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/kansen`, lastModified: kansenUpdated },
    ...KANSEN_PAGES.map((p) => ({ url: `${BASE_URL}/kansen/${p.slug}`, lastModified: kansenUpdated })),
  ];

  return [...staticRoutes, ...kansenRoutes, ...symptomRoutes, ...diseaseRoutes, ...selfPayRoutes, ...blogRoutes];
}
