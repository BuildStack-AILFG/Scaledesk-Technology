import Link from "next/link";
import { LineHeading } from "../fx/Motion";
import CircuitTraces from "../fx/CircuitTraces";
import { CLIENTS } from "../../../lib/proof";

/* Simple monochrome glyphs so client names read as a logo row. */
const GLYPHS = [
  <circle key="a" cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />,
  <path key="b" d="M9 2 16 9 9 16 2 9Z" fill="none" stroke="currentColor" strokeWidth="1.8" />,
  <path key="c" d="M3 3h12v12H3z M3 9h12 M9 3v12" fill="none" stroke="currentColor" strokeWidth="1.6" />,
  <path key="d" d="M9 2a7 7 0 1 0 7 7h-7z" fill="currentColor" />,
  <path key="e" d="M2 14 9 3l7 11z" fill="none" stroke="currentColor" strokeWidth="1.8" />,
];

function ClientRow() {
  if (!CLIENTS.length) return null;
  // Repeat the list so the row fills the width and fades out on the right.
  const row = [...CLIENTS, ...CLIENTS].slice(0, 8);
  return (
    <ul
      aria-label="Businesses using ScaleDesk"
      className="flex flex-wrap items-center gap-x-10 gap-y-5 [mask-image:linear-gradient(90deg,#000_55%,transparent_95%)]"
    >
      {row.map((c, i) => (
        <li
          key={`${c.name}-${i}`}
          aria-hidden={i >= CLIENTS.length ? "true" : undefined}
          className={`sd-enter items-center gap-2 text-[15px] font-medium uppercase tracking-[0.04em] text-white/85 ${i >= CLIENTS.length ? "hidden lg:flex" : "flex"}`}
          style={{ "--d": `${1700 + i * 90}ms` }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {GLYPHS[i % GLYPHS.length]}
          </svg>
          {c.name}
        </li>
      ))}
    </ul>
  );
}

/**
 * Homepage hero: a light UPPERCASE headline that writes itself in line by line
 * over a violet grid, circuit traces drawing in around it, the pitch and calls
 * to action bottom-right, client logos along the base.
 */
export default function Hero() {
  return (
    <section className="sd-hero-bleed relative isolate overflow-hidden">
      {/* Grid + glows */}
      <div aria-hidden="true" className="sd-grid-bg absolute inset-0 -z-20 [mask-image:radial-gradient(130%_100%_at_70%_20%,#000_30%,transparent_85%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(40%_60%_at_0%_40%,rgba(91,33,182,0.35),transparent_70%),radial-gradient(35%_40%_at_85%_0%,rgba(139,92,246,0.12),transparent_70%)]"
      />
      <CircuitTraces
        live
        preset="heroRight"
        trigger="mount"
        delay={0.5}
        className="absolute right-0 top-[60px] -z-10 hidden w-[56%] max-w-[760px] md:block"
      />
      <CircuitTraces
        live
        preset="heroLeft"
        trigger="mount"
        delay={0.9}
        className="absolute left-[6%] top-[48%] -z-10 w-[70%] max-w-[480px] opacity-80 md:w-[36%]"
      />

      <div className="sd-container flex min-h-[max(640px,100svh)] flex-col pb-12 pt-[clamp(120px,17vh,190px)]">
        <LineHeading
          as="h1"
          trigger="mount"
          delay={0.15}
          step={0.4}
          className="text-[clamp(42px,5.4vw,78px)] font-light leading-[1.02] tracking-[-0.01em]"
          lines={[{ t: "Engineering" }, { t: "intelligent" }, { t: "automation" }]}
        />

        <div className="mt-auto grid items-end gap-10 pt-16 lg:grid-cols-[1fr_380px]">
          <div aria-hidden="true" />
          <div>
            <p className="sd-enter text-[15.5px] leading-relaxed text-sd-body" style={{ "--d": "1300ms" }}>
              India&apos;s automation and engineering partner. We design, build and run AI agents, workflows and
              software that help businesses scale, reliably and on budget.
            </p>
            <div className="sd-enter mt-6 flex flex-wrap gap-3" style={{ "--d": "1500ms" }}>
              <Link href="/services" className="sd-btn sd-btn-outline">
                Explore services
              </Link>
              <Link href="/contact?topic=demo" className="sd-btn sd-btn-primary">
                Book a demo
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 lg:mt-20">
          <ClientRow />
        </div>
      </div>
    </section>
  );
}
