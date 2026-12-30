import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "../shell/Reveal";
import SmartLink from "../shell/SmartLink";
import ProductLogo from "../shell/ProductLogo";

/**
 * A product's plans as cards. Data: `item.pricing` in lib/catalog/platforms.js
 * ({ note, trial?, source?, plans: [{ name, price, blurb, features[], highlight? }] }).
 *
 * `compact` drops the section chrome so /pricing can stack one block per product.
 */
export default function PricingBlock({ item, compact = false, headingLevel = "h2" }) {
  const { plans, note, trial, source } = item.pricing;
  const Heading = headingLevel;
  const cols = plans.length >= 4 ? "lg:grid-cols-4" : plans.length === 3 ? "lg:grid-cols-3" : plans.length === 2 ? "lg:grid-cols-2" : "lg:max-w-[440px]";
  const cta = (p) =>
    p.price.startsWith("₹") && item.trial
      ? { label: item.trial.label, href: item.trial.href, external: true }
      : { label: "Talk to sales", href: `/contact?topic=sales&product=${item.slug}`, external: false };

  const body = (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {compact ? (
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sd-line bg-white">
                <ProductLogo product={item} size={26} />
              </span>
              <Heading className="font-display text-[clamp(22px,2vw,28px)] font-bold tracking-tight text-sd-ink">
                {item.name} <span className="text-sd-muted">{item.kind}</span>
              </Heading>
            </div>
          ) : (
            <>
              <p className="sd-label">Pricing</p>
              <Heading className="sd-h2 mt-4">Simple pricing in rupees</Heading>
            </>
          )}
          <p className="mt-3 max-w-[640px] text-[15.5px] leading-relaxed text-sd-muted">
            {note}
            {trial ? <span className="font-semibold text-sd-ink"> {trial}.</span> : null}
          </p>
        </div>
        {source && (
          <SmartLink href={source} external className="sd-link text-[14.5px]">
            Full plan details <ArrowUpRight size={15} aria-hidden="true" />
          </SmartLink>
        )}
      </div>

      <ul className={`mt-8 grid gap-5 sm:grid-cols-2 ${cols}`}>
        {plans.map((p, i) => {
          const c = cta(p);
          const hot = p.highlight;
          return (
            <Reveal
              as="li"
              key={p.name}
              delay={(i % 4) * 60}
              className={`relative flex flex-col rounded-[20px] border p-7 ${
                hot ? "border-transparent bg-sd-navy text-white shadow-[0_24px_48px_-24px_rgba(10,47,107,0.65)]" : "border-sd-line bg-white"
              }`}
            >
              {hot && (
                <span className="absolute -top-3 left-7 rounded-full bg-sd-teal px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white">
                  Popular
                </span>
              )}
              <p className={`font-display text-[17px] font-bold ${hot ? "text-white" : "text-sd-ink"}`}>{p.name}</p>
              <p className={`mt-1 text-[14px] ${hot ? "text-white/70" : "text-sd-muted"}`}>{p.blurb}</p>
              <p className="mt-6 flex items-baseline gap-1.5">
                <span className={`font-display text-[clamp(30px,3vw,38px)] font-extrabold tracking-tight ${hot ? "text-white" : "text-sd-ink"}`}>
                  {p.price}
                </span>
                {p.price.startsWith("₹") && <span className={`text-[14px] ${hot ? "text-white/70" : "text-sd-muted"}`}>/month</span>}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-[14.5px] leading-snug ${hot ? "text-white/85" : "text-sd-body"}`}>
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
                        hot ? "bg-white/15 text-[#7fe3ea]" : "bg-sd-tint text-sd-teal-dark"
                      }`}
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <SmartLink
                href={c.href}
                external={c.external}
                data-track={c.external ? "start_trial" : "talk_to_sales"}
                className={`sd-btn mt-8 justify-center ${hot ? "sd-btn-light" : "sd-btn-outline sd-btn-plain"}`}
              >
                {c.label}
              </SmartLink>
            </Reveal>
          );
        })}
      </ul>
    </>
  );

  if (compact) return <div>{body}</div>;

  return (
    <section id="pricing" className="sd-surface sd-section scroll-mt-32">
      <div className="sd-container">
        {body}
        <p className="mt-8 text-[14px] text-sd-muted">
          Comparing products?{" "}
          <Link href="/pricing" className="font-semibold text-sd-blue hover:underline">
            See pricing for the whole suite
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
