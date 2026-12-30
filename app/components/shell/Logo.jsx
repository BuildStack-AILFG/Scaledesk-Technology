/**
 * ScaleDesk logo for the shared header and footer: the brand mark redrawn as SVG (the supplied
 * file is a small raster) beside the two-tone wordmark in Lato. The dark parts use currentColor,
 * set in shell.css: navy on the white header, white on the dark footer.
 */
const SIZES = { sm: 20, md: 32, lg: 44 };

export function LogoMark({ size = 25, className = "" }) {
  return (
    <svg width={Math.round(size * 2.128)} height={size} viewBox="150 157 481 226" aria-hidden="true" className={className}>
      <path fill="#0cabae" d="M200 277h62v95h-62zM577 157h54v52h-54z" />
      <path className="sd-logo-blue" fill="#0a63c4" d="M281 215h62v157h-62z" />
      <path
        fill="currentColor"
        d="M363 157h63v96l-63 29zM365 293 568 198v19h20v146a20 20 0 0 1-20 20H150v-12h215v-53l24-9v62h159V247l-183 66z"
      />
    </svg>
  );
}

export default function Logo({ size = "md", className = "" }) {
  const h = SIZES[size] ?? SIZES.md;
  return (
    <span className={`sd-logo inline-flex items-end gap-2 ${className}`}>
      <LogoMark size={h} />
      <span className="sd-logo-word" style={{ fontSize: Math.round(h * 0.92) }}>
        Scale<span>Desk</span>
      </span>
    </span>
  );
}
