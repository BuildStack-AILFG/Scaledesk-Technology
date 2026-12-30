import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  seoTitle: "Terms of Service | ScaleDesk Technology",
  metaDescription: "The terms for using ScaleDesk's website and products: plans, trials, fees, your data, acceptable use, AI features, liability and Indian governing law.",
  path: "/legal/terms-of-service",
  primaryKeyword: "ScaleDesk Terms of Service",
});

export default function Layout({ children }) {
  return children;
}
