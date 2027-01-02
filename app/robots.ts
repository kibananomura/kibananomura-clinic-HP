import type { MetadataRoute } from "next";

import { BASE_URL } from "./lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/admin-docs/", "/recruit-check", "/recruit-news"],
      },
      // 所長の顔写真は Google の画像検索・検索結果のサムネイルに使わせない（2027-01-02 所長指示。サムネイルは診療所のロゴにする）
      {
        userAgent: "Googlebot-Image",
        disallow: ["/director.png", "/_next/image?url=%2Fdirector.png"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
