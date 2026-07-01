import { reviews } from '../data/products'
import { useReveal } from '../hooks/useMotion'

export default function Reviews() {
  const rv = useReveal()
  const belt = [...reviews, ...reviews] // duplicate for seamless loop

  return (
    <section className="reviews" id="reviews">
      <div className="wrap rev-head rv" ref={rv}>
        <h2>Word from<br />the <em>ground</em></h2>
        <div className="rev-score">
          <b>Excellent</b>
          <div className="stars">★★★★★</div>
          <span>Based on 35 Google reviews</span>
        </div>
      </div>
      <div className="rev-belt">
        {belt.map((r, i) => (
          <article className="rev-card" key={i} aria-hidden={i >= reviews.length}>
            <div className="stars">{'★'.repeat(r.stars)}</div>
            <div className="rev-quote">“{r.text.split('.')[0]}.”</div>
            <p>{r.text.split('.').slice(1).join('.').trim()}</p>
            <div className="who">{r.name}<span>{r.date}</span></div>
          </article>
        ))}
      </div>
    </section>
  )
}
