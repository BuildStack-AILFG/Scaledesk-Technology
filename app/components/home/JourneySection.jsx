import Link from "next/link";
import { Bot, ArrowRight } from "lucide-react";
import Reveal from "../shell/Reveal";
import ProductLogo from "../shell/ProductLogo";

/**
 * How the ForGrow products fit together along one customer's journey, with the AI agents
 * running underneath. The connector line draws itself when the section scrolls into view
 * (`.sd-draw`, CSS only, reduced-motion safe).
 *
 * `steps`: [{ stage, title, body, product: { slug, name, kind, accent, logo, mark, href } }]
 */
export default function JourneySection({ steps }) {
  return (
    <section className="bg-white sd-section">
      <div className="sd-container">
        <Reveal className="mx-auto max-w-[780px] text-center">
          <p className="sd-label">How it fits together</p>
          <h2 className="sd-h2 mt-4">One customer journey. One family of products.</h2>
          <p className="sd-lead mt-5">
            Each ForGrow product does one job brilliantly, and they hand the customer to each other, so nothing falls
            between your tools or your teams.
          </p>
        </Reveal>

        <Reveal as="ol" className="sd-journey sd-swipe relative mt-12 gap-4 md:mt-16 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-5">
          <svg aria-hidden="true" className="sd-draw pointer-events-none absolute left-[6%] right-[6%] top-[38px] hidden h-2 lg:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="#cfd7e2" strokeWidth="2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            <line className="sd-draw-line" x1="0" y1="1" x2="100" y2="1" stroke="#00a3b0" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength="100" />
          </svg>
          {steps.map((s, i) => (
            <li key={s.stage} className="relative" style={{ "--i": i }}>
              <Link
                href={s.product.href}
                className="group sd-fcard is-hoverable relative flex h-full flex-col bg-white p-6"
                style={{ "--accent": s.product.accent }}
              >
                <span className="relative z-10 flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-sd-line bg-white shadow-[0_10px_24px_-14px_rgba(11,27,51,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
                  <ProductLogo product={s.product} size={32} />
                </span>
                <span className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: s.product.accent }}>
                  {String(i + 1).padStart(2, "0")} · {s.stage}
                </span>
                <span className="mt-2 font-display text-[19px] font-bold leading-snug tracking-tight text-sd-ink">{s.title}</span>
                <span className="mt-2 flex-1 text-[15px] leading-relaxed text-sd-muted">{s.body}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-sd-ink">
                  {s.product.name} {s.product.kind}
                  <ArrowRight size={15} className="text-sd-faint transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </Reveal>

        <Reveal delay={120} className="mt-6">
          <Link
            href="/agents"
            className="group flex flex-col items-start gap-4 rounded-[22px] bg-[linear-gradient(110deg,#061f4a,#0a2f6b_55%,#0b4a6e)] p-6 text-white shadow-[0_24px_50px_-28px_rgba(6,31,74,0.8)] sm:flex-row sm:items-center sm:p-7"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#7fe3ea]">
              <Bot size={24} aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block font-display text-[18px] font-bold tracking-tight">ForGrow AI agents run across every step</span>
              <span className="mt-1 block text-[15px] text-white/70">
                Voice, sales, support, finance, hiring and marketing agents answer, follow up and hand over to your team when it matters.
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#7fe3ea]">
              Meet the agents <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
