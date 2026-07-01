/**
 * Infinite ticker. Renders the item list twice so the CSS keyframe
 * (translateX(-100%) on the first track) loops seamlessly.
 */
export default function Marquee({ items, speed = 26, className = '' }) {
  const row = (key) => (
    <div className="marquee-item" key={key} aria-hidden={key === 'b'}>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 46 }}>
          {it}<span className="star">✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marquee ${className}`} style={{ '--mq-speed': `${speed}s` }}>
      <div className="marquee-track">{row('a')}{row('b')}</div>
    </div>
  )
}
