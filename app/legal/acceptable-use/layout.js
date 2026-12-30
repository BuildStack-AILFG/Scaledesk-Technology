import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Acceptable Use Policy",
  seoTitle: "Acceptable Use Policy | ScaleDesk Technology",
  metaDescription: "Rules for messaging, calls, content and AI when using ScaleDesk products, including WhatsApp opt-in and TRAI DND rules.",
  path: "/legal/acceptable-use",
  primaryKeyword: "ScaleDesk Acceptable Use Policy",
});

export default function Layout({ children }) {
  return children;
}
