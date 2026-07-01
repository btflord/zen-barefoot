/* Hand-drawn SVG objects used across the site. All strokes use
   currentColor or brand vars so sections can re-tint them. */

export function CircleBadge({ text = 'FEEL THE GROUND • ZEN BAREFOOT • ', dark = false }) {
  return (
    <svg viewBox="0 0 120 120">
      <defs>
        <path id="badge-circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill={dark ? 'rgba(12,17,14,0.85)' : 'rgba(250,248,242,0.9)'} stroke={dark ? '#c8f542' : '#24443a'} strokeWidth="1.4" />
      <text fontSize="11.6" letterSpacing="2.4" fill={dark ? '#f2efe8' : '#24443a'} fontFamily="Space Grotesk, sans-serif" fontWeight="600">
        <textPath href="#badge-circ">{text}</textPath>
      </text>
    </svg>
  )
}

/* --- Sustainability rotating seal -------------------------------------- */
export function SealSVG() {
  return (
    <svg viewBox="0 0 300 300" className="seal-rot">
      <defs>
        <path id="seal-circ" d="M150,150 m-118,0 a118,118 0 1,1 236,0 a118,118 0 1,1 -236,0" />
      </defs>
      <circle cx="150" cy="150" r="148" fill="none" stroke="rgba(242,239,232,0.28)" strokeWidth="1.4" />
      <circle cx="150" cy="150" r="88" fill="none" stroke="rgba(242,239,232,0.28)" strokeWidth="1.4" strokeDasharray="3 6" />
      <text fontSize="19.5" letterSpacing="5" fill="#e0cfae" fontFamily="Space Grotesk" fontWeight="600">
        <textPath href="#seal-circ">RECYCLED MATERIALS • MADE IN INDIA • CRUELTY FREE • </textPath>
      </text>
    </svg>
  )
}

/* Wavy section divider that echoes the brand mark */
export function WaveDivider({ flip = false, fill = 'var(--paper)' }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"
      style={{ display: 'block', width: '100%', height: 'clamp(34px,6vw,90px)', transform: flip ? 'scaleY(-1)' : 'none' }}>
      <path d="M0,48 C240,88 480,8 720,40 C960,72 1200,20 1440,52 L1440,90 L0,90 Z" fill={fill} />
    </svg>
  )
}
