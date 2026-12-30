import { buildPageMetadata } from "../../../lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Refund and Cancellation Policy",
  seoTitle: "Refund & Cancellation Policy | ScaleDesk Technology",
  metaDescription: "How to cancel a ScaleDesk product subscription, when refunds apply and how long they take.",
  path: "/legal/refund-policy",
  primaryKeyword: "ScaleDesk Refund and Cancellation Policy",
});

export default function Layout({ children }) {
  return children;
}
