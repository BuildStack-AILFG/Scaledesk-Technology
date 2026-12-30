import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Grievance Redressal",
  seoTitle: "Grievance Redressal | ScaleDesk Technology",
  metaDescription: "How to raise a grievance with ScaleDesk's Grievance Officer, with response timelines under Indian law.",
  path: "/legal/grievance-redressal",
  primaryKeyword: "ScaleDesk Grievance Redressal",
});

export default function Layout({ children }) {
  return children;
}
