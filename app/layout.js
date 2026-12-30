import { DM_Sans, Inter, Lato, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import TrackClicks from "./components/shell/TrackClicks";
import "./globals.css";
import "./corporate.css";
import "./components/shell/shell.css";
import SiteShell from "./components/shell/SiteShell";
import JsonLd from "./components/seo/JsonLd";
import { buildPageMetadata } from "../lib/seo/metadata";
import { siteGraph } from "../lib/seo/schema";
import { KEYWORDS } from "../lib/seo/config";
import { getNavData } from "../lib/nav";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

// Display face for headings; Inter stays the body face.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Logo wordmark only.
const lato = Lato({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-logo",
  display: "swap",
});

// Header, footer and landing page.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = buildPageMetadata({
  title: "Products That Grow Your Business — AI Agents & Platforms",
  seoTitle: "ScaleDesk Technology | Products That Grow Your Business",
  metaDescription:
    "ScaleDesk Technology is a product company that helps businesses grow their sales with platforms such as LeadForGrow, ForGrow AI agents, and expert engineering services.",
  path: "/",
  primaryKeyword: "AI agents and business growth platforms",
  secondaryKeywords: [
    ...KEYWORDS.brand,
    ...KEYWORDS.core.slice(0, 8),
    ...KEYWORDS.products,
  ],
  longTailKeywords: [
    "AI CRM for small business",
    "AI agents for sales and support",
    "business messaging and social engagement software",
    "AI and automation company India",
  ],
});

/** Browser UI colour and scaling. */
export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  // Built on the server and passed down as plain JSON so the client shell does
  // not bundle the lib/seo content data.
  const nav = getNavData();

  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${jakarta.variable} ${dmSans.variable} ${lato.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="application/rss+xml" href="/blog/rss.xml" title="ScaleDesk Blog" />
      </head>
      <body
        className={`min-h-full flex flex-col ${inter.className}`}
      >
        <JsonLd data={siteGraph()} />
        <SiteShell nav={nav}>{children}</SiteShell>
        {/* Cookieless page-view analytics (no personal data, no consent banner needed). */}
        <Analytics />
        <TrackClicks />
        {/* Third-party chat widget. Was previously placed directly under <html>
            (invalid markup); same script, now loaded via next/script. */}
        <Script
          src="https://wap-production-ce44.up.railway.app/api/public/widget/dI0a6XETdWzXDuYq.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
