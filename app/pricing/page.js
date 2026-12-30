import Link from "next/link";
import JsonLd from "../components/seo/JsonLd";
import PageHero from "../components/pages/PageHero";
import PricingBlock from "../components/catalog/PricingBlock";
import FaqList from "../components/catalog/FaqList";
import HomeCta from "../components/home/HomeCta";
import Reveal from "../components/shell/Reveal";
import { buildPageMetadata } from "../../lib/seo/metadata";
import { pageGraph } from "../../lib/seo/schema";
import { PLATFORMS } from "../../lib/catalog/platforms";
import { AGENT_SUITE } from "../../lib/catalog/agents";

const PAGE_DESCRIPTION =
  "Pricing for LeadForGrow CRM, TalkForGrow (WhatsApp), DMForGrow (Instagram) and PeopleForGrow (HR), in rupees. Plans from ₹799 a month, free trials, GST extra.";

export const metadata = buildPageMetadata({
  title: "Pricing — LeadForGrow, TalkForGrow, DMForGrow & PeopleForGrow",
  seoTitle: "Pricing | ScaleDesk — WhatsApp, Instagram & CRM plans in ₹",
  metaDescription: PAGE_DESCRIPTION,
  path: "/pricing",
  primaryKeyword: "WhatsApp CRM pricing India",
  secondaryKeywords: ["LeadForGrow pricing", "TalkForGrow pricing", "DMForGrow pricing", "Instagram automation pricing"],
});

const FAQS = [
  {
    question: "Are prices inclusive of GST?",
    answer: "No. Prices are per month in Indian rupees and GST is added at checkout. Your invoice shows the GST breakup.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. TalkForGrow and DMForGrow have a 14-day free trial with no card needed, and LeadForGrow can also be tried without a card. PeopleForGrow starts with a demo.",
  },
  {
    question: "Can I pay yearly?",
    answer: "Yes. Yearly billing costs less: about 20% off on TalkForGrow and DMForGrow and about 23% off on LeadForGrow.",
  },
  {
    question: "Do WhatsApp messages cost extra?",
    answer:
      "Meta charges for some WhatsApp message categories (for example marketing templates) separately from the software. TalkForGrow's plan price covers the software.",
  },
  {
    question: "Can I use several products together?",
    answer:
      "Yes. Each product is priced on its own, and they are designed to work together: WhatsApp and Instagram conversations can flow into LeadForGrow as leads. Talk to us for a bundle price.",
  },
  {
    question: "How can I cancel or get a refund?",
    answer: "You can cancel any time from your account; your plan stays active until the end of the paid period. See our Refund and Cancellation Policy for details.",
  },
];

export default function PricingPage() {
  const graph = pageGraph({
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ],
    page: { title: "Pricing", description: PAGE_DESCRIPTION, path: "/pricing" },
    faqs: FAQS,
  });

  return (
    <>
      <JsonLd data={graph} />
      <main>
        <PageHero
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Pricing", href: "/pricing" },
          ]}
          label="Pricing"
          title="Simple pricing, in rupees"
          lead="Start with the product that solves your most pressing problem. Every plan is month to month, with free trials on our messaging and Instagram products."
          narrow
        />

        <section className="sd-surface sd-section">
          <div className="sd-container space-y-20">
            {PLATFORMS.filter((p) => p.pricing).map((p) => (
              <div key={p.slug} id={p.slug} className="scroll-mt-32">
                <PricingBlock item={p} compact headingLevel="h2" />
                <p className="mt-5 text-[14.5px] text-sd-muted">
                  {p.descriptor}{" "}
                  <Link href={`/products/${p.slug}`} className="font-semibold text-sd-blue hover:underline">
                    Explore {p.name}
                  </Link>
                </p>
              </div>
            ))}

            <Reveal className="sd-fcard sd-fcard-dark p-8 sm:p-10">
              <span className="sd-fcard-grid" aria-hidden="true" />
              <div className="relative grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7fe3ea]">{AGENT_SUITE.name} and custom work</p>
                  <h2 className="mt-3 font-display text-[clamp(22px,2.2vw,30px)] font-bold leading-snug tracking-tight text-white">
                    AI agents and implementation are priced for your use case
                  </h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/75">
                    Voice minutes, conversation volume and the systems we connect to change the price, so we quote after a short call. You get a written estimate before any work starts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <Link href="/contact?topic=sales&product=agents" className="sd-btn sd-btn-light" data-track="talk_to_sales">
                    Get a quote
                  </Link>
                  <Link href="/agents" className="sd-btn sd-btn-ghost-light sd-btn-plain">
                    See the agents
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <FaqList faqs={FAQS} />
        <HomeCta title="Not sure which plan fits?" lead="Tell us how many leads and conversations you handle, and we will recommend a plan." />
      </main>
    </>
  );
}
