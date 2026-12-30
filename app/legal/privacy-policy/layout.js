import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  seoTitle: "Privacy Policy | ScaleDesk Technology",
  metaDescription: "How ScaleDesk collects, uses and protects personal data across its website and products (LeadForGrow, TalkForGrow, DMForGrow, PeopleForGrow, ForGrow AI), and your rights under India's DPDP Act.",
  path: "/legal/privacy-policy",
  primaryKeyword: "ScaleDesk Privacy Policy",
});

export default function Layout({ children }) {
  return children;
}
