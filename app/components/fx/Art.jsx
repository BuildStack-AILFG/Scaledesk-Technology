import { LogoMark } from "../shell/Logo";
import { CHANNEL } from "./Tint";

/**
 * Original SVG illustrations in the violet "circuit" language: glassy violet
 * faces, glow, grid floors and travelling pulses. Pure SVG + SMIL/CSS, so they
 * render on the server and animate without JavaScript. Decorative only.
 */

/* ── Shared defs ──────────────────────────────────────────────────────── */
function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c4b5fd" />
        <stop offset="1" stopColor="#8b5cf6" />
      </linearGradient>
      <linearGradient id={`${id}-left`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6d3ee8" />
        <stop offset="1" stopColor="#2a1366" />
      </linearGradient>
      <linearGradient id={`${id}-right`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4c24b3" />
        <stop offset="1" stopColor="#1b0d45" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3b2a66" stopOpacity="0.9" />
        <stop offset="1" stopColor="#15102a" stopOpacity="0.9" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.55" />
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.5" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22" fill="none" stroke="rgba(139,92,246,0.14)" strokeWidth="1" />
      </pattern>
    </defs>
  );
}

/** A pulse that runs along `d` forever. */
function Pulse({ d, dur = 3, begin = 0, r = 2 }) {
  return (
    <g opacity="0">
      <circle r={r * 2.6} fill="#8b5cf6" opacity="0.3" />
      <circle r={r} fill="#ddd6fe" />
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </g>
  );
}

/* Isometric box: top diamond + two side faces, 2:1 projection. */
function IsoBox({ cx, cy, a, h, id, lit = false, children }) {
  const top = `${cx},${cy - a / 2} ${cx + a},${cy} ${cx},${cy + a / 2} ${cx - a},${cy}`;
  const left = `${cx - a},${cy} ${cx},${cy + a / 2} ${cx},${cy + a / 2 + h} ${cx - a},${cy + h}`;
  const right = `${cx + a},${cy} ${cx},${cy + a / 2} ${cx},${cy + a / 2 + h} ${cx + a},${cy + h}`;
  return (
    <g>
      <polygon points={left} fill={`url(#${id}-left)`} />
      <polygon points={right} fill={`url(#${id}-right)`} />
      <polygon points={top} fill={`url(#${id}-top)`} opacity={lit ? 1 : 0.85} stroke="#ddd6fe" strokeOpacity="0.5" strokeWidth="0.8" />
      {children}
    </g>
  );
}

/* ── 1. Chip hub: a chip with circuit lines radiating to the edges ───── */
export function ChipHub({ className = "" }) {
  const id = "chip";
  const lines = [
    "M200 112 V70 H150 V40 H40",
    "M200 112 V60 H250 V30 H360",
    "M178 130 H120 V100 H20",
    "M222 130 H280 V100 H380",
    "M178 150 H110 V190 H30",
    "M222 150 H300 V185 H370",
    "M190 172 V215 H140 V250",
    "M210 172 V220 H262 V250",
  ];
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true">
      <Defs id={id} />
      <ellipse cx="200" cy="140" rx="160" ry="110" fill={`url(#${id}-glow)`} opacity="0.55" />
      {lines.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(167,139,250,0.35)" strokeWidth="1" />
          <Pulse d={d} id={id} dur={2.6 + (i % 4) * 0.5} begin={i * 0.35} r={1.6} />
        </g>
      ))}
      <rect x="176" y="112" width="48" height="58" rx="4" fill="#1a1230" stroke="rgba(196,181,253,0.55)" />
      <rect x="170" y="106" width="60" height="70" rx="6" fill="none" stroke="rgba(139,92,246,0.25)" />
      <g transform="translate(186 127)">
        <LogoMark size={28} />
      </g>
    </svg>
  );
}

/* ── 2. Four-point star on a glowing disc, dots orbiting ─────────────── */
export function StarOrbit({ className = "" }) {
  const id = "star";
  const orbit = "M70 150 A130 34 0 1 0 330 150 A130 34 0 1 0 70 150";
  return (
    <svg viewBox="0 0 400 230" className={className} aria-hidden="true">
      <Defs id={id} />
      <ellipse cx="200" cy="160" rx="150" ry="44" fill="url(#star-glow)" />
      <ellipse cx="200" cy="150" rx="130" ry="34" fill="none" stroke="rgba(167,139,250,0.25)" />
      <g className="sd-bob" style={{ transformOrigin: "200px 100px" }}>
        <path
          d="M200 22 L214 86 L272 100 L214 114 L200 178 L186 114 L128 100 L186 86 Z"
          fill="none"
          stroke="rgba(139,92,246,0.3)"
          strokeWidth="22"
          strokeLinejoin="round"
        />
        <path
          d="M200 22 L214 86 L272 100 L214 114 L200 178 L186 114 L128 100 L186 86 Z"
          fill="none"
          stroke="url(#star-top)"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path d="M200 50 L208 92 L244 100 L208 108 L200 150 L192 108 L156 100 L192 92 Z" fill="#0e0a1a" />
      </g>
      {[0, 1.3, 2.6, 3.9].map((b) => (
        <g key={b}>
          <circle r="6" fill="#8b5cf6" opacity="0.3" />
          <circle r="2.4" fill="#c4b5fd" />
          <animateMotion dur="5.2s" begin={`${b}s`} repeatCount="indefinite" path={orbit} />
        </g>
      ))}
    </svg>
  );
}

/* ── 3. Glass pyramid of three triangles on a grid (AI agents) ───────── */
export function Pyramid({ labels = ["Voice", "Sales", "Support"], className = "" }) {
  const id = "pyr";
  const traces = [
    "M60 40 V96 H20",
    "M300 30 V80 H350 V120",
    "M20 180 H70 V230",
    "M380 200 H330 V250",
    "M120 20 V60",
    "M250 260 V300",
  ];
  const tri = (pts) => pts.map((p) => p.join(",")).join(" ");
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true">
      <Defs id={id} />
      <rect width="400" height="320" fill={`url(#${id}-grid)`} />
      {traces.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(139,92,246,0.45)" />
          <Pulse d={d} id={id} dur={3 + (i % 3)} begin={i * 0.5} />
        </g>
      ))}
      <ellipse cx="200" cy="170" rx="150" ry="120" fill={`url(#${id}-glow)`} opacity="0.5" />
      {[
        { pts: [[200, 40], [272, 166], [128, 166]], l: labels[0], lx: 200, ly: 136 },
        { pts: [[122, 178], [194, 302], [50, 302]], l: labels[1], lx: 122, ly: 272 },
        { pts: [[278, 178], [350, 302], [206, 302]], l: labels[2], lx: 278, ly: 272 },
      ].map((t, i) => (
        <g key={t.l} className="sd-bob" style={{ "--d": `${i * 400}ms` }}>
          <polygon
            points={tri(t.pts)}
            fill={`url(#${id}-glass)`}
            stroke="rgba(196,181,253,0.55)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <polygon points={tri(t.pts)} fill="none" stroke="rgba(139,92,246,0.35)" strokeWidth="6" strokeLinejoin="round" opacity="0.35" />
          <text x={t.lx} y={t.ly} textAnchor="middle" fontSize="12" fontWeight="500" fill="#f4f1ff" style={{ fontFamily: "var(--font-body)" }}>
            {t.l}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── 4. Isometric servers on a circuit board (engineering) ───────────── */
export function IsoServers({ className = "" }) {
  const id = "iso";
  const board = "M60 200 L200 130 L340 200 L200 270 Z";
  const wires = [
    "M110 205 L150 185 L190 205 L230 185",
    "M200 250 L240 230 L280 250",
    "M120 175 L160 155",
    "M250 165 L290 185 L320 170",
  ];
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true">
      <Defs id={id} />
      <rect width="400" height="320" fill={`url(#${id}-grid)`} opacity="0.7" />
      <ellipse cx="200" cy="200" rx="170" ry="90" fill={`url(#${id}-glow)`} />
      <path d={board} fill="rgba(26,18,48,0.85)" stroke="rgba(167,139,250,0.45)" />
      {wires.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(167,139,250,0.6)" strokeWidth="1.4" />
          <Pulse d={d} id={id} dur={2.2 + i * 0.4} begin={i * 0.4} />
        </g>
      ))}
      {/* light beams rising from the servers */}
      {[[200, 60], [236, 78], [164, 78]].map(([x, y], i) => (
        <rect key={x} x={x - 1} y={y - 50} width="2" height="56" fill="url(#iso-top)" opacity="0.5" className="sd-blink" style={{ "--d": `${i * 500}ms` }} />
      ))}
      <IsoBox cx={164} cy={150} a={30} h={38} id={id} />
      <IsoBox cx={236} cy={150} a={30} h={38} id={id} />
      <IsoBox cx={200} cy={130} a={30} h={38} id={id} lit />
      <IsoBox cx={200} cy={172} a={30} h={38} id={id} />
      {/* rack slits */}
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${178 + 0} ${196 + k * 9} L200 ${207 + k * 9}`} stroke="rgba(221,214,254,0.5)" strokeWidth="1" />
      ))}
      <IsoBox cx={300} cy={236} a={16} h={10} id={id} lit />
      <IsoBox cx={96} cy={196} a={16} h={10} id={id} />
    </svg>
  );
}

/* ── 5. Floating cubes on a hexagon network (cloud & integrations) ───── */
export function CubeNetwork({ className = "" }) {
  const id = "cube";
  const nodes = [
    [200, 160, 34],
    [110, 90, 18],
    [300, 96, 18],
    [96, 236, 16],
    [310, 240, 22],
    [200, 50, 14],
  ];
  const hex = "M200 40 L320 100 L320 230 L200 290 L80 230 L80 100 Z";
  const spokes = nodes.slice(1).map(([x, y]) => `M200 160 L${x} ${y}`);
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true">
      <Defs id={id} />
      <rect width="400" height="320" fill={`url(#${id}-grid)`} opacity="0.6" />
      <path d={hex} fill="none" stroke="rgba(139,92,246,0.4)" />
      <path d="M200 70 L290 115 L290 215 L200 260 L110 215 L110 115 Z" fill="none" stroke="rgba(139,92,246,0.18)" />
      {spokes.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(167,139,250,0.35)" />
          <Pulse d={d} id={id} dur={2.4 + (i % 3) * 0.6} begin={i * 0.45} />
        </g>
      ))}
      <ellipse cx="200" cy="170" rx="90" ry="60" fill={`url(#${id}-glow)`} />
      {nodes.map(([x, y, a], i) => (
        <g key={`${x}-${y}`} className="sd-bob" style={{ "--d": `${i * 350}ms` }}>
          <IsoBox cx={x} cy={y - a / 2} a={a} h={a} id={id} lit={i === 0} />
        </g>
      ))}
    </svg>
  );
}

/* ── 6. "API" glyph in extruded violet (official APIs card) ──────────── */
export function GlyphStack({ text = "API", className = "" }) {
  return (
    <span aria-hidden="true" className={`sd-3d select-none ${className}`}>
      {text}
    </span>
  );
}

/* ── 7. Product chip: a glowing tile holding a product logo, wired to the grid ── */
export function ProductChip({ children, channel, className = "" }) {
  const id = "pchip";
  const c = channel ? CHANNEL[channel] : null;
  const wires = [
    "M200 108 V60 H120 V20",
    "M200 212 V250 H290 V300",
    "M128 160 H70 V110 H0",
    "M272 160 H340 V210 H400",
    "M150 130 H110 V40",
    "M250 190 H300 V280",
  ];
  return (
    <div className={`relative h-full w-full ${className}`}>
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <Defs id={id} />
        <rect width="400" height="320" fill={`url(#${id}-grid)`} />
        {!c && <ellipse cx="200" cy="160" rx="170" ry="120" fill={`url(#${id}-glow)`} opacity="0.7" />}
        {wires.map((d, i) => (
          <g key={d}>
            <path d={d} fill="none" stroke={c ? c.text : "rgba(167,139,250,0.4)"} strokeOpacity={c ? 0.45 : 1} />
            <Pulse d={d} id={id} dur={2.6 + (i % 3) * 0.7} begin={i * 0.4} />
          </g>
        ))}
        <rect x="128" y="108" width="144" height="104" rx="6" fill="#140e26" stroke={c ? c.text : "rgba(196,181,253,0.5)"} strokeOpacity={c ? 0.6 : 1} />
        <rect x="120" y="100" width="160" height="120" rx="9" fill="none" stroke="rgba(139,92,246,0.22)" />
      </svg>
      {c && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: `radial-gradient(45% 50% at 50% 50%, ${c.glow.replace("0.45", "0.3")}, transparent 75%)` }}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[30%] w-[30%] min-w-[120px] items-center justify-center">{children}</div>
      </div>
    </div>
  );
}
