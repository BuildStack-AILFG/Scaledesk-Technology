"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { tint } from "./Tint";

/**
 * The "infrastructure" tree: a violet spine with branches, three nodes above
 * and two below. When scrolled into view the spine draws out from the centre
 * and the nodes light up one by one (grey → white), about every half second.
 * Collapses to a vertical list on small screens.
 *
 * nodes: [{ icon: ReactNode, title, body }] (5 items; first 3 above, last 2 below)
 */
const EASE = [0.22, 1, 0.36, 1];

function Node({ node, lit }) {
  return (
    <div className={`flex flex-col items-center px-4 text-center transition-all duration-700 ${lit ? "opacity-100" : "opacity-30"}`}>
      <span
        className={`flex h-11 w-11 items-center justify-center transition-all duration-700 ${
          lit ? "text-sd-violet-hi drop-shadow-[0_0_14px_rgba(139,92,246,0.85)]" : "text-sd-faint"
        }`}
      >
        {node.icon}
      </span>
      <h3 className={`mt-4 text-[17px] font-medium transition-colors duration-700 ${lit ? "text-white" : "text-sd-muted"}`}>{node.title}</h3>
      <p className="mt-2 max-w-[300px] text-[13.5px] leading-relaxed text-sd-muted">{tint(node.body)}</p>
    </div>
  );
}

/* Vertical branch with an arrowhead pointing up at its node. */
function Branch({ className = "", lit, down = false }) {
  return (
    <span aria-hidden="true" className={`absolute w-px ${className}`}>
      <motion.span
        className={`absolute inset-0 bg-sd-violet shadow-[0_0_10px_#8b5cf6] ${down ? "origin-top" : "origin-bottom"}`}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: lit ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <span
        className={`absolute left-1/2 h-0 w-0 -translate-x-1/2 border-x-[3.5px] border-x-transparent transition-opacity duration-500 ${
          down ? "-bottom-1 border-t-[6px] border-t-sd-violet" : "-top-1 border-b-[6px] border-b-sd-violet"
        } ${lit ? "opacity-100" : "opacity-0"}`}
      />
    </span>
  );
}

export default function TreeTimeline({ nodes }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setStep(nodes.length + 1);
      return;
    }
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setStep(n);
      if (n > nodes.length) clearInterval(id);
    }, 480);
    return () => clearInterval(id);
  }, [inView, reduce, nodes.length]);

  const top = nodes.slice(0, 3);
  const bottom = nodes.slice(3, 5);
  const spine = step >= 1;

  return (
    <div ref={ref}>
      {/* Desktop tree */}
      <div className="relative hidden lg:block">
        <div className="grid grid-cols-3 pb-16">
          {top.map((n, i) => (
            <Node key={n.title} node={n} lit={step >= i + 1} />
          ))}
        </div>

        {/* Spine with arrowheads at both ends */}
        <div className="relative h-px">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-center bg-sd-violet shadow-[0_0_12px_#8b5cf6]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: spine ? 1 : 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <span aria-hidden="true" className={`absolute -left-1 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[3.5px] border-r-[6px] border-y-transparent border-r-sd-violet transition-opacity duration-700 ${spine ? "opacity-100" : "opacity-0"}`} />
          <span aria-hidden="true" className={`absolute -right-1 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-sd-violet transition-opacity duration-700 ${spine ? "opacity-100" : "opacity-0"}`} />
          {/* Branches up between the top columns, stem down in the centre */}
          <Branch className="bottom-0 left-1/3 h-[150px]" lit={step >= 2} />
          <Branch className="bottom-0 left-2/3 h-[150px]" lit={step >= 3} />
          <Branch className="top-0 left-1/2 h-[150px]" lit={step >= 4} down />
        </div>

        <div className="grid grid-cols-2 pt-16">
          {bottom.map((n, i) => (
            <Node key={n.title} node={n} lit={step >= i + 4} />
          ))}
        </div>
      </div>

      {/* Mobile: vertical rail */}
      <ol className="relative space-y-10 border-l border-sd-violet/50 pl-8 lg:hidden">
        {nodes.map((n, i) => (
          <li key={n.title} className={`relative transition-opacity duration-700 ${step >= i + 1 ? "opacity-100" : "opacity-30"}`}>
            <span aria-hidden="true" className="absolute -left-[36px] top-2 h-2 w-2 rotate-45 bg-sd-violet shadow-[0_0_10px_#8b5cf6]" />
            <span className="text-sd-violet-hi">{n.icon}</span>
            <h3 className="mt-3 text-[17px] font-medium text-white">{n.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-sd-muted">{tint(n.body)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
