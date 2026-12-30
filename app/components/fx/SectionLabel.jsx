import { Appear, DrawLine } from "./Motion";
import { tint } from "./Tint";

const pad = (n) => String(n).padStart(2, "0");

/** "FEATURES ———————————— [01/07]": the hairline row that opens each section. */
export default function SectionLabel({ label, index, total = 7, className = "" }) {
  return (
    <div className={className}>
      <DrawLine />
      <Appear y={8} amount={1} className="mt-3.5 flex items-center justify-between gap-4 text-[12px] uppercase tracking-[0.06em] text-sd-muted">
        <span>{label}</span>
        {index != null && (
          <span className="tabular-nums tracking-[0.04em]">
            [{pad(index)}/{pad(total)}]
          </span>
        )}
      </Appear>
    </div>
  );
}

/**
 * Section heading block: two-tone UPPERCASE headline on the left, a short
 * paragraph on the right (desktop), as in every section of the reference.
 */
export function SectionHead({ heading, lead, className = "", children }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-16 ${className}`}>
      {heading}
      {(lead || children) && (
        <Appear delay={0.2} className="lg:pt-2">
          {lead && <p className="max-w-[460px] text-[15px] leading-relaxed text-sd-body">{tint(lead)}</p>}
          {children}
        </Appear>
      )}
    </div>
  );
}
