import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Data Processing Terms",
  seoTitle: "Data Processing Terms (DPA) | ScaleDesk Technology",
  metaDescription: "How ScaleDesk processes your customers' personal data as your Data Processor under India's DPDP Act.",
  path: "/legal/data-processing",
  primaryKeyword: "ScaleDesk Data Processing Terms",
});

export default function Layout({ children }) {
  return children;
}
