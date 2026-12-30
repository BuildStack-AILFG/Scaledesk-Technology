import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  seoTitle: "Cookie Policy | ScaleDesk Technology",
  metaDescription: "What the ScaleDesk website stores in your browser: only strictly necessary cookies and cookieless analytics, no advertising cookies.",
  path: "/legal/cookie-policy",
  primaryKeyword: "ScaleDesk Cookie Policy",
});

export default function Layout({ children }) {
  return children;
}
