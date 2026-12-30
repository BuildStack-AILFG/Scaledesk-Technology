"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ProductLogo from "../shell/ProductLogo";

/**
 * Interactive product showcase: one tab per ForGrow product, each with its real product
 * illustration. Auto-advances every 7 s (with a progress bar) until the visitor interacts;
 * pauses on hover/focus; never auto-advances with prefers-reduced-motion.
 *
 * `products`: plain JSON built on the server in app/page.js.
 */
const DWELL = 7000;

export default function ProductShowcase({ products }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef(null);
  const p = products[i];

  // Start rotating only once the section is on screen, and only if motion is welcome.
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % products.length), DWELL);
    return () => clearTimeout(t);
  }, [auto, paused, i, products.length]);

  const choose = (n) => {
    setI(n);
    setAuto(false); // the visitor is in control now
  };

  return (
    <div
      ref={rootRef}
      className="sd-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ "--accent": p.accent }}
    >
      <div role="tablist" aria-label="ForGrow products" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {products.map((x, n) => {
          const on = n === i;
          return (
            <button
              key={x.slug}
              type="button"
              role="tab"
              id={`pt-${x.slug}`}
              aria-selected={on}
              aria-controls="pt-panel"
              onClick={() => choose(n)}
              className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 ${
                on ? "border-transparent bg-white shadow-[0_14px_30px_-16px_rgba(11,27,51,0.45)]" : "border-sd-line bg-white/60 hover:bg-white"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sd-line bg-white">
                <ProductLogo product={x} size={24} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-[15px] font-bold tracking-tight text-sd-ink">{x.name}</span>
                <span className="block truncate text-[12.5px] text-sd-muted">{x.kind}</span>
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-sd-line">
                {on && (
                  <span
                    key={`${i}-${auto && !paused}`}
                    className={`block h-full origin-left ${auto && !paused ? "sd-progress" : ""}`}
                    style={{ background: x.accent, "--dwell": `${DWELL}ms`, transform: auto && !paused ? undefined : "scaleX(1)" }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="pt-panel"
        role="tabpanel"
        aria-labelledby={`pt-${p.slug}`}
        className="mt-5 grid items-center gap-8 overflow-hidden rounded-[28px] border border-sd-line bg-white p-6 shadow-[0_30px_70px_-40px_rgba(11,27,51,0.45)] sm:p-9 lg:grid-cols-[0.9fr_1.25fr] lg:gap-12 lg:p-12"
      >
        <div key={p.slug} className="sd-xfade">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            {p.name} · {p.kind}
          </p>
          <h3 className="mt-3 font-display text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.15] tracking-tight text-sd-ink">{p.heroTitle}</h3>
          <p className="mt-4 text-[16.5px] leading-relaxed text-sd-body">{p.heroLead}</p>
          <ul className="mt-6 space-y-3">
            {p.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-[15.5px] leading-snug text-sd-body">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ background: `${p.accent}1a`, color: p.accent }}
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={p.href} className="sd-btn sd-btn-primary">
              Explore {p.name}
            </Link>
            {p.priceFrom ? (
              <Link href={`/pricing#${p.slug}`} className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-sd-ink">
                From {p.priceFrom}/month
                <ArrowRight size={16} className="text-sd-faint transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ) : (
              <Link href={`/contact?topic=sales&product=${p.slug}`} className="text-[15px] font-semibold text-sd-blue hover:underline">
                Talk to sales
              </Link>
            )}
          </div>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-6 -z-0 rounded-[36px] opacity-60 blur-2xl" style={{ background: `radial-gradient(60% 60% at 60% 40%, ${p.accent}33, transparent 70%)` }} />
          <div
            key={p.photo.src}
            className="sd-xfade relative overflow-hidden rounded-[18px] border border-sd-line bg-sd-surface shadow-[0_24px_50px_-28px_rgba(11,27,51,0.5)]"
            style={{ aspectRatio: `${p.photo.w} / ${p.photo.h}` }}
          >
            <Image src={p.photo.src} alt={p.photo.alt} fill unoptimized sizes="(min-width: 1024px) 50vw, 92vw" style={{ objectFit: "contain" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
