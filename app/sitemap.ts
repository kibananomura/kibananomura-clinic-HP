import type { MetadataRoute } from "next";
import { SYMPTOMS } from "./lib/symptoms-data";
import { DISEASES } from "./lib/diseases-data";
import { SELFPAY_ITEMS } from "./lib/selfpay-data";
import { generatedPosts } from "./lib/blog-data.generated";
import { BASE_URL } from "./lib/seo";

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

  return [...staticRoutes, ...symptomRoutes, ...diseaseRoutes, ...selfPayRoutes, ...blogRoutes];
}
