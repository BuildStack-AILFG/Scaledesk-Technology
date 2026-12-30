import Link from "next/link";
import { BadgeIndianRupee, Handshake, ShieldCheck, UserCheck } from "lucide-react";
import Reveal from "../shell/Reveal";
import { IconTile, accent } from "../ui/CardParts";

/** Reasons to choose ScaleDesk. Every line here must stay verifiable (see lib/legal and lib/catalog). */
const REASONS = [
  {
    icon: BadgeIndianRupee,
    color: "#0A5FBE",
    title: "Built for India, priced in rupees",
    body: "Plans from ₹799 a month with GST invoices, free trials on our messaging products, and support during Indian business hours.",
    link: { label: "See pricing", href: "/pricing" },
  },
  {
    icon: ShieldCheck,
    color: "#00A3B0",
    title: "Official WhatsApp and Instagram APIs",
    body: "TalkForGrow and DMForGrow connect through Meta's official platforms, not unofficial tools that put your number or account at risk.",
    link: { label: "Security", href: "/legal/security" },
  },
  {
    icon: Handshake,
    color: "#1F9D55",
    title: "Set up for you",
    body: "Start on your own, or let our team connect your channels, import your contacts and build the first automations with you.",
    link: { label: "Book a demo", href: "/contact?topic=demo" },
  },
  {
    icon: UserCheck,
    color: "#7C4DFF",
    title: "Your data stays yours",
    body: "We never sell it, never train AI on your customers' conversations, and AI agents hand over to a person when it matters.",
    link: { label: "Privacy", href: "/legal/privacy-policy" },
  },
];

export default function WhyScaleDesk() {
  return (
    <section className="sd-surface sd-section">
      <div className="sd-container">
        <Reveal className="max-w-[720px]">
          <p className="sd-label">Why ScaleDesk</p>
          <h2 className="sd-h2 mt-4">A partner that grows with you, not just another tool</h2>
        </Reveal>
        <ul className="sd-swipe mt-10 gap-4 md:mt-12 md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className="sd-fcard is-hoverable flex h-full flex-col p-7" style={accent(r.color)}>
              <IconTile icon={r.icon} size={48} />
              <h3 className="sd-h3 mt-6">{r.title}</h3>
              <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-sd-muted">{r.body}</p>
              <Link href={r.link.href} className="sd-link mt-6 !text-[15px]">
                {r.link.label}
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
