"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Motion primitives for the dark "circuit" system. Every element carries
 * `data-fx` so SiteShell's <noscript> rule can show it without JavaScript.
 */

const EASE = [0.22, 1, 0.36, 1];
const GREY = "#9a94ad";

/** Fades, rises and un-blurs once when scrolled into view. */
export function Appear({ as = "div", delay = 0, y = 24, amount = 0.25, className = "", style, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      data-fx=""
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline that reveals line by line: each line rises in grey, then settles to
 * its own colour (white, or grey for the second tone), the hero cadence of the
 * reference. `lines` is [{ t: "WHY BUSINESSES", tone: "white" | "grey" }].
 * `flow` sets the tones inline so the headline wraps naturally (section
 * headings: "BUILT FOR REAL BUSINESS AND REAL-WORLD WORK"), revealing word by word.
 * `trigger="mount"` plays on load (hero); "view" waits for scroll.
 */
export function LineHeading({ as = "h2", lines, className = "", delay = 0, step, trigger = "view", flow = false }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.h2;
  const play = trigger === "mount" ? { animate: "in" } : { whileInView: "in", viewport: { once: true, amount: 0.5 } };
  const items = flow ? lines.flatMap((l) => l.t.split(" ").map((w) => ({ t: w, tone: l.tone }))) : lines;
  const gap = step ?? (flow ? 0.07 : 0.22);
  return (
    <Tag className={className} initial={reduce ? false : "out"} {...play} data-fx="">
      {items.map((l, i) => {
        const to = /whatsapp/i.test(l.t) ? "#4ade80" : /instagram/i.test(l.t) ? "#f472b6" : l.tone === "grey" ? GREY : "#ffffff";
        return (
          <motion.span
            key={i}
            className={flow ? "inline-block" : "block"}
            variants={{
              out: { opacity: 0, y: "0.35em", filter: "blur(8px)", color: GREY },
              in: {
                opacity: 1,
                y: "0em",
                filter: "blur(0px)",
                color: [GREY, GREY, to],
                transition: {
                  delay: delay + i * gap,
                  duration: 0.9,
                  ease: EASE,
                  color: { delay: delay + i * gap, duration: 1.3, times: [0, 0.45, 1] },
                },
              },
            }}
            style={reduce ? { color: to } : undefined}
          >
            {l.t}
            {flow && i < items.length - 1 ? " " : null}
          </motion.span>
        );
      })}
    </Tag>
  );
}

/** Children rise in one after another (bento cards, grids). */
export function Stagger({ as = "div", className = "", gap = 0.09, delay = 0, amount = 0.15, children }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      data-fx=""
      className={className}
      initial={reduce ? false : "out"}
      whileInView="in"
      viewport={{ once: true, amount }}
      variants={{ out: {}, in: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", className = "", style, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      data-fx=""
      className={className}
      style={style}
      variants={{
        out: { opacity: 0, y: 28, filter: "blur(6px)" },
        in: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Hairline that draws from the left (section label rows). */
export function DrawLine({ className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      data-fx=""
      className={`block h-px origin-left bg-[rgba(255,255,255,0.16)] ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.2, delay, ease: EASE }}
    />
  );
}
