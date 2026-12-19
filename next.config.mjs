/** @type {import('next').NextConfig} */
const SURVEY_FORM_URL = "https://forms.gle/i5YCRkvWt2quXaxU7";

const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    formats: ["image/webp"],
    remotePatterns: [],
  },
  // 基本的なセキュリティヘッダー（HTTPSの強制はVercelが付けるHSTSで行われている）
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/survey",
        destination: SURVEY_FORM_URL,
        permanent: false,
      },
      // GLP-1のページは載せない（2026-12-09 決定、12-13 所長判断で削除）。来た人は一覧へ
      { source: "/self-pay/glp1", destination: "/symptoms", permanent: true },
      { source: "/symptoms/weight-glp1", destination: "/symptoms", permanent: true },
      // 善玉コレステロールの2本を1本にまとめた（2026-12-19 所長、文章の近さ0.969）
      { source: "/blog/hdl-sagerukata", destination: "/blog/hdl-takasugi", permanent: true },
      // 感染症の続報は、毎週書き換える1ページ（/kansen）にまとめた（2026-12-19 所長）。各週の要点は /kansen の「これまでの週」
      ...["kansen-2026-07", "kansen-2026-11", "kansen-2026-11-2", "kansen-2026-11-3", "kansen-2026-12", "kansen-2026-12-2", "kansen-2026-12-3"].map(
        (slug) => ({ source: `/blog/${slug}`, destination: "/kansen", statusCode: 301 }),
      ),
    ];
  },
  webpack: (config, { dev }) => {
    if (dev && process.env.NEXT_DEV_WEBPACK === "1") {
      // Prevent stale chunk references (e.g. Cannot find module './948.js')
      config.cache = false;
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ["**/node_modules/**"],
      };
    }
    return config;
  },
};

export default nextConfig;
