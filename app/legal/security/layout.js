import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Security",
  seoTitle: "Security | ScaleDesk Technology",
  metaDescription: "How ScaleDesk protects data in its products and how to report a security vulnerability.",
  path: "/legal/security",
  primaryKeyword: "ScaleDesk Security",
});

export default function Layout({ children }) {
  return children;
}
