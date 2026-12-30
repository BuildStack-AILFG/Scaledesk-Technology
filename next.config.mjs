const WIDGET = "https://wap-production-ce44.up.railway.app";
const isDev = process.env.NODE_ENV !== "production";
/** Content-Security-Policy. Next inlines its bootstrap scripts and styles, hence 'unsafe-inline'. */
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval' " : ""}${WIDGET} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${WIDGET} ${WIDGET.replace("https", "wss")} https://vitals.vercel-insights.com https://va.vercel-scripts.com`,
  `frame-src 'self' ${WIDGET}`,
  "media-src 'self' blob: https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: CSP },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" },
        ],
      },
      {
        source: "/(.*\\.(?:jpg|jpeg|png|webp|avif|svg|ico|woff2))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // ── Renamed products ─────────────────────────────────────────
      // Pricing is not shown publicly; send old links to the sales enquiry form (temporary, easy to undo).
      { source: "/pricing", destination: "/contact?topic=sales", permanent: false },
      { source: "/products/scaledesk-hrm", destination: "/products/peopleforgrow", permanent: true },
      { source: "/hrm", destination: "/products/peopleforgrow", permanent: true },
      { source: "/scaledesk-hrm", destination: "/products/peopleforgrow", permanent: true },
      { source: "/leadforgrow", destination: "/products/leadforgrow-crm", permanent: true },
      { source: "/leadforgrow-crm", destination: "/products/leadforgrow-crm", permanent: true },
      { source: "/talkforgrow", destination: "/products/talkforgrow", permanent: true },
      // DMForGrow was renamed twice (EngageForGrow, then its old name below): keep every old URL working
      { source: "/products/engageforgrow", destination: "/products/dmforgrow", permanent: true },
      { source: "/engageforgrow", destination: "/products/dmforgrow", permanent: true },
      { source: "/dmforgrow", destination: "/products/dmforgrow", permanent: true },
      { source: "/products/gramforgrow", destination: "/products/dmforgrow", permanent: true },
      { source: "/gramforgrow", destination: "/products/dmforgrow", permanent: true },
      { source: "/product/:slug", destination: "/products/:slug", permanent: true },
      // ── Retired product pages ────────────────────────────────────
      { source: "/products/ai-analytics", destination: "/services/data-pipelines", permanent: true },
      { source: "/products/revenue-protection", destination: "/services", permanent: true },
      // ── Retired solutions pages (folded into platforms, agents, services) ──
      { source: "/solutions", destination: "/products", permanent: true },
      { source: "/solutions/ai-crm", destination: "/products/leadforgrow-crm", permanent: true },
      { source: "/solutions/hrms-platform", destination: "/products/peopleforgrow", permanent: true },
      { source: "/solutions/ai-agents", destination: "/agents", permanent: true },
      { source: "/solutions/business-automation", destination: "/services/business-automation", permanent: true },
      { source: "/solutions/data-analytics", destination: "/services/data-pipelines", permanent: true },
      { source: "/solutions/enterprise-portal", destination: "/services/custom-software-development", permanent: true },
      { source: "/solutions/cloud-migration", destination: "/services/cloud-native-development", permanent: true },
      { source: "/solutions/digital-transformation", destination: "/services/digital-transformation", permanent: true },
      { source: "/solutions/mvp-accelerator", destination: "/services/mvp-development", permanent: true },
      { source: "/solutions/revenue-protection", destination: "/services", permanent: true },
      { source: "/solutions/:slug", destination: "/products", permanent: true },
      // ── Retired content pages ────────────────────────────────────
      { source: "/case-studies", destination: "/blog", permanent: true },
      { source: "/case-studies/:slug", destination: "/blog", permanent: true },
      { source: "/resources", destination: "/blog", permanent: true },
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/insights/:path*", destination: "/blog", permanent: true },
      // ── Founder pages folded into /about ─────────────────────────
      { source: "/about/founder", destination: "/about", permanent: true },
      { source: "/about/cto", destination: "/about", permanent: true },
      { source: "/team/:path*", destination: "/about", permanent: true },
      { source: "/founder", destination: "/about", permanent: true },
      { source: "/cto", destination: "/about", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/legal/linkedin", destination: "/about", permanent: true },
      // ── Aliases ─────────────────────────────────────────────────
      { source: "/service/:slug", destination: "/services/:slug", permanent: true },
      { source: "/privacy", destination: "/legal/privacy-policy", permanent: true },
      { source: "/terms", destination: "/legal/terms-of-service", permanent: true },
      { source: "/cookies", destination: "/legal/cookie-policy", permanent: true },
      { source: "/company", destination: "/about", permanent: true },
      { source: "/platform", destination: "/products", permanent: true },
    ];
  },
};

export default nextConfig;
