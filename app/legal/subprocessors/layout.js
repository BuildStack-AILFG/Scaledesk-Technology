import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Subprocessors",
  seoTitle: "Subprocessors | ScaleDesk Technology",
  metaDescription: "The third-party providers that process personal data for ScaleDesk's website and products, what they do and where they are based.",
  path: "/legal/subprocessors",
  primaryKeyword: "ScaleDesk Subprocessors",
});

export default function Layout({ children }) {
  return children;
}
