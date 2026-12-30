"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Glowing orthogonal "circuit" polylines that draw themselves in, light a dot
 * at the terminal, then carry a travelling pulse forever, the signature motif
 * of the reference. Layouts are fixed point lists (no randomness), so server
 * and client render identically.
 */

const toD = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

/* Preset layouts, each in its own viewBox. */
export const TRACES = {
  heroRight: {
    viewBox: "0 0 640 420",
    paths: [
      [[40, 0], [40, 28], [92, 28], [92, 70], [150, 70], [150, 118]],
      [[200, 0], [200, 44], [262, 44], [262, 18], [330, 18]],
      [[300, 150], [300, 112], [356, 112], [356, 70], [420, 70], [420, 40], [470, 40]],
      [[150, 240], [150, 200], [226, 200], [226, 156], [262, 156]],
      [[470, 160], [470, 126], [530, 126], [530, 92], [600, 92]],
      [[60, 300], [60, 268], [120, 268]],
      [[380, 260], [380, 220], [430, 220]],
    ],
  },
  heroLeft: {
    viewBox: "0 0 420 300",
    paths: [
      [[150, 0], [150, 70], [110, 70], [110, 110], [60, 110], [60, 150], [10, 150]],
      [[250, 10], [250, 60], [232, 60]],
      [[150, 120], [196, 120], [196, 160], [240, 160], [240, 200]],
      [[110, 300], [110, 228], [170, 228], [170, 200]],
      [[280, 290], [280, 236], [320, 236], [320, 266], [380, 266]],
      [[20, 210], [64, 210]],
    ],
  },
  cta: {
    viewBox: "0 0 1200 360",
    paths: [
      [[0, 60], [140, 60], [140, 120], [260, 120], [260, 80], [330, 80]],
      [[0, 280], [90, 280], [90, 230], [210, 230], [210, 300], [300, 300]],
      [[1200, 50], [1080, 50], [1080, 110], [960, 110], [960, 70], [900, 70]],
      [[1200, 300], [1110, 300], [1110, 240], [990, 240], [990, 290], [920, 290]],
    ],
  },
  card: {
    viewBox: "0 0 400 260",
    paths: [
      [[0, 60], [60, 60], [60, 120], [120, 120]],
      [[400, 40], [330, 40], [330, 100], [270, 100]],
      [[40, 260], [40, 200], [110, 200]],
      [[360, 260], [360, 190], [300, 190], [300, 160]],
    ],
  },
};

/**
 * `live`: after drawing in, every line keeps moving forever: it retracts and
 * redraws on its own rhythm (so the circuit shape keeps changing), a light
 * streak runs along it, and its terminal dot breathes.
 */
export default function CircuitTraces({ preset = "heroRight", trigger = "view", delay = 0, className = "", pulse = true, live = false }) {
  const reduce = useReducedMotion();
  const { viewBox, paths } = TRACES[preset];
  const play = trigger === "mount" ? { animate: "in" } : { whileInView: "in", viewport: { once: true, amount: 0.2 } };

  return (
    <motion.svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none ${className}`}
      initial={reduce ? false : "out"}
      {...play}
      fill="none"
    >
      {paths.map((pts, i) => {
        const d = toD(pts);
        const end = pts[pts.length - 1];
        const t = delay + i * 0.16;
        return (
          <g key={i}>
            <motion.path
              d={d}
              stroke="rgba(139,92,246,0.55)"
              strokeWidth="1"
              variants={{
                out: { pathLength: 0, pathOffset: 0, opacity: 0 },
                in:
                  live && !reduce
                    ? {
                        // draw → hold → retract forwards → pause, looping with a per-line phase
                        pathLength: [0, 1, 1, 0, 0],
                        pathOffset: [0, 0, 0, 1, 0],
                        opacity: 1,
                        transition: {
                          pathLength: { delay: t, duration: 5.5 + (i % 4) * 0.8, times: [0, 0.3, 0.65, 0.92, 1], ease: "easeInOut", repeat: Infinity },
                          pathOffset: { delay: t, duration: 5.5 + (i % 4) * 0.8, times: [0, 0.3, 0.65, 0.92, 1], ease: "easeInOut", repeat: Infinity },
                          opacity: { delay: t, duration: 0.2 },
                        },
                      }
                    : { pathLength: 1, opacity: 1, transition: { pathLength: { delay: t, duration: 1.6, ease: [0.65, 0, 0.35, 1] }, opacity: { delay: t, duration: 0.2 } } },
              }}
            />
            {live && !reduce && (
              <path
                d={d}
                pathLength="100"
                stroke="#c4b5fd"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="sd-comet"
                style={{ "--d": `${(t + 0.9).toFixed(2)}s`, "--dur": `${2.6 + (i % 3) * 0.7}s` }}
              />
            )}
            <motion.circle
              cx={end[0]}
              cy={end[1]}
              r="2.2"
              fill="#a78bfa"
              stroke="rgba(139,92,246,0.35)"
              strokeWidth="4"
              className={live && !reduce ? "sd-blink" : undefined}
              style={live ? { "--d": `${Math.round((t + 1.6) * 1000)}ms` } : undefined}
              variants={{
                out: { opacity: 0, scale: 0 },
                in: { opacity: 1, scale: 1, transition: { delay: t + 1.4, duration: 0.4 } },
              }}
            />
            {pulse && !reduce && (
              <g opacity="0">
                <circle r="5" fill="#8b5cf6" opacity="0.28" />
                <circle r="1.8" fill="#ddd6fe" />
                <animateMotion dur={`${3.2 + (i % 3) * 0.9}s`} begin={`${t + 1.8}s`} repeatCount="indefinite" path={d} />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${3.2 + (i % 3) * 0.9}s`} begin={`${t + 1.8}s`} repeatCount="indefinite" />
              </g>
            )}
          </g>
        );
      })}
    </motion.svg>
  );
}
