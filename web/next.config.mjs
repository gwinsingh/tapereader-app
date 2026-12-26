// The front door (/) is a static page in public/home, in six views (built by scripts/home/build.js). The library of
// research notes is /research; until 26 Dec 2026 it was /blog, and every old address leads to the new one.
// The old scanner pages show sample data while they are rebuilt, so they send visitors to the front door.
// Set SHOW_SCANNER to true to bring them back.
const HOME_DEFAULT = "/home/longtape.html";
const SHOW_SCANNER = false;
const scannerRedirects = SHOW_SCANNER ? [] : [
  { source: "/setups/:path*", destination: "/", permanent: false },
  { source: "/ticker/:path*", destination: "/", permanent: false },
  { source: "/watchlist", destination: "/", permanent: false },
  { source: "/about", destination: "/", permanent: false },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // before the pages of the app, because app/page.tsx (the old scanner) also answers to /
      beforeFiles: [{ source: "/", destination: HOME_DEFAULT }],
      afterFiles: [
      { source: "/home/:view([a-z]+)", destination: "/home/:view.html" },
      {
        source: "/4-week-challenge",
        destination: "/4-week-challenge/index.html",
      },
      {
        source: "/4-week-challenge/",
        destination: "/4-week-challenge/index.html",
      },
      // "Anatomy of a Drop" study: static pages in public/studies/market-drops (built by scripts/marketdrops)
      {
        source: "/studies/market-drops",
        destination: "/studies/market-drops/index.html",
      },
      {
        source: "/studies/market-drops/",
        destination: "/studies/market-drops/index.html",
      },
      // "2026, seen from a distance": one static page in public/studies/year-2026 (built by scripts/yearreview)
      { source: "/studies/year-2026", destination: "/studies/year-2026/index.html" },
      // Research notes: static pages in public/research, built by scripts/blog/build.js from Markdown posts.
      // Files (assets, feed.xml) are served as they are; these rules give the pages clean addresses.
      { source: "/research", destination: "/research/index.html" },
      { source: "/research/tags/:tag([a-z0-9-]+)", destination: "/research/tags/:tag.html" },
      { source: "/research/series/:id([a-z0-9-]+)", destination: "/research/series/:id.html" },
      { source: "/research/collections/:id([a-z0-9-]+)", destination: "/research/collections/:id.html" },
      { source: "/research/:slug([a-z0-9-]+)", destination: "/research/:slug.html" },
      ],
    };
  },
  async redirects() {
    return [
      ...scannerRedirects,
      { source: "/blog", destination: "/research", permanent: false },
      { source: "/blog/:path*", destination: "/research/:path*", permanent: false },
      // AI Buildout Atlas: a self-contained static site with relative links, so its address must end in a file name.
      { source: "/studies/ai-buildout-atlas", destination: "/studies/ai-buildout-atlas/index.html", permanent: false },
    ];
  },
};

export default nextConfig;
