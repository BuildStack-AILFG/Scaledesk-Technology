import Link from "next/link";
import { Appear, StaggerItem } from "./Motion";
import { CHANNEL, chipTone, tint } from "./Tint";

/**
 * The reference's layout blocks, reused everywhere so every section shares its
 * exact structure:
 *   <BentoCard>    hairline cell: small title + muted copy on top, art below
 *   <AltRow>       2-col bordered row, art panel on a grid | icon, UPPERCASE title, copy
 *   <Lane>         dashed lane with "⚡ chip" tokens sliding along it
 *   <ButtonPair>   centred ghost + solid violet buttons that close a section
 */

export function BentoCard({ title, body, children, className = "", art = "h-[240px]" }) {
  return (
    <StaggerItem className={`relative flex flex-col overflow-hidden border-sd-line-strong ${className}`}>
      <div className="relative z-10 p-5 sm:p-6">
        <h3 className="text-[15px] font-medium text-white">{title}</h3>
        {body && <p className="mt-2 max-w-[440px] text-[13px] leading-relaxed text-sd-muted">{tint(body)}</p>}
      </div>
      <div className={`relative mt-auto flex items-center justify-center ${art}`}>{children}</div>
    </StaggerItem>
  );
}

export function Lane({ chips, speed = "11s", reverse = false }) {
  const row = [...chips, ...chips];
  return (
    <div className={`sd-lane ${reverse ? "is-reverse" : ""}`} style={{ "--speed": speed }}>
      <div className="sd-lane-track">
        {[...row, ...row].map((c, i) => (
          <span key={i} className={`sd-lane-chip ${chipTone(c)}`}>
            <svg width="9" height="11" viewBox="0 0 9 11" aria-hidden="true">
              <path d="M5.5 0 0 6.2h3.6L3 11l6-6.4H5.2z" fill="#a78bfa" />
            </svg>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Lanes({ lanes }) {
  return (
    <div className="flex w-full flex-col justify-center gap-4 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      {lanes.map((l, i) => (
        <Lane key={i} {...l} />
      ))}
    </div>
  );
}

/* Small violet line icons used by AltRow. */
export const ROW_ICONS = {
  spark: <path d="M14 2C14 9 19 14 26 14 19 14 14 19 14 26 14 19 9 14 2 14 9 14 14 9 14 2Z" />,
  orbit: (
    <>
      <ellipse cx="14" cy="14" rx="11" ry="4.5" />
      <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(60 14 14)" />
      <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(120 14 14)" />
    </>
  ),
  nodes: (
    <>
      <circle cx="14" cy="14" r="5" />
      <path d="M14 2v7M14 19v7M2 14h7M19 14h7" />
    </>
  ),
  arrows: <path d="M14 3v8M14 17v8M3 14h8M17 14h8M10 7l4-4 4 4M10 21l4 4 4-4M7 10l-4 4 4 4M21 10l4 4-4 4" />,
};

export function RowIcon({ name, channel }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke={channel ? CHANNEL[channel].text : "#a78bfa"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ filter: `drop-shadow(0 0 10px ${channel ? CHANNEL[channel].glow : "rgba(139,92,246,0.9)"})` }}
      aria-hidden="true"
    >
      {ROW_ICONS[name] ?? ROW_ICONS.spark}
    </svg>
  );
}

export function AltRow({ art, icon = "spark", iconNode, title, body, flip = false, href, channel, children }) {
  const titleEl = <h3 className="mt-7 text-[16px] font-normal uppercase tracking-[0.02em] text-white">{title}</h3>;
  return (
    <Appear className="grid border border-sd-line-strong md:grid-cols-2">
      <div
        className={`relative h-[300px] overflow-hidden border-sd-line-strong bg-[#0c0818] sm:h-[360px] ${
          flip ? "border-b md:order-2 md:border-b-0 md:border-l" : "border-b md:border-b-0 md:border-r"
        }`}
      >
        {art}
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        {iconNode ?? <RowIcon name={icon} channel={channel} />}
        {href ? (
          <Link href={href} className="transition-colors hover:[&>h3]:text-sd-violet-hi">
            {titleEl}
          </Link>
        ) : (
          titleEl
        )}
        <p className="mt-3 max-w-[480px] text-[14px] leading-relaxed text-sd-muted">{tint(body)}</p>
        {children}
      </div>
    </Appear>
  );
}

export function ButtonPair({ secondary = { label: "Explore services", href: "/services" }, primary = { label: "Book a demo", href: "/contact?topic=demo" }, className = "mt-12" }) {
  return (
    <Appear className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {secondary && (
        <Link href={secondary.href} className="sd-btn sd-btn-outline">
          {secondary.label}
        </Link>
      )}
      {primary && (
        <Link href={primary.href} className="sd-btn sd-btn-primary">
          {primary.label}
        </Link>
      )}
    </Appear>
  );
}
