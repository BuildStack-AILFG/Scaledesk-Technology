/**
 * Channel colours inside the violet system: WhatsApp reads green, Instagram
 * reads pink, wherever they are named. Keep these subtle: text tint, chip
 * border and glow only.
 */
export const CHANNEL = {
  wa: { text: "#4ade80", glow: "rgba(37,211,102,0.45)" },
  ig: { text: "#f472b6", glow: "rgba(225,48,108,0.45)" },
};

const RE = /(WhatsApp|Instagram)/g;

/** "wa" | "ig" | null for a word, product name or label. */
export function channelOf(text = "") {
  if (/whatsapp|talkforgrow/i.test(text)) return "wa";
  if (/instagram|dmforgrow/i.test(text)) return "ig";
  return null;
}

/** Wraps "WhatsApp" / "Instagram" inside a string in their tint. */
export function tint(text) {
  if (typeof text !== "string" || !RE.test(text)) return text;
  RE.lastIndex = 0;
  return text.split(RE).map((part, i) =>
    part === "WhatsApp" ? (
      <span key={i} className="sd-wa">
        {part}
      </span>
    ) : part === "Instagram" ? (
      <span key={i} className="sd-ig">
        {part}
      </span>
    ) : (
      part
    )
  );
}

/** Class for a chip that names a channel: "is-wa" / "is-ig" / "". */
export function chipTone(text) {
  const c = channelOf(text);
  return c ? `is-${c}` : "";
}
