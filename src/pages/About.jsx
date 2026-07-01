import { Link } from 'react-router-dom'
import { useParallax, useReveal } from '../hooks/useMotion'

/* Founder story — condensed from zenbarefoot.com/pages/our-story */
const CHAPTERS = [
  {
    title: 'The athlete',
    body: 'Sahib was a marathon runner — training day in, day out in the most premium running shoes money could buy.',
    chips: [['SHOES', '₹20K']]
  },
  {
    title: 'The injury',
    body: 'A slow-building injury, two months in the making, finally stopped him. Ten physiotherapist and doctor visits later, the culprit was clear: the shoes themselves.',
    chips: [['VISITS', '10+'], ['MONTHS', '2']]
  },
  {
    title: 'The research',
    body: 'Off his feet and curious, he noticed rehab professionals in the West wearing foot-shaped, thin-soled, zero-cushion shoes. Decades of research pointed the same way — more cushion, more unnatural gait, more injury.',
    chips: [['FINDING', 'CUSHION ≠ SAFETY']]
  },
  {
    title: 'The gap',
    body: 'Good barefoot shoes were either painfully expensive to import into India, or such poor quality nobody would want to wear them. There was no in-between.',
    chips: [['OPTIONS', 'ZERO']]
  },
  {
    title: 'Zen Barefoot',
    body: 'So he did the obvious: quit his job and built India’s first barefoot shoe company. Designed in India, priced for India, made for feet everywhere.',
    chips: [['FOUNDED', 'INDIA 🇮🇳']],
    accent: true
  }
]

const VERBS = [
  { img: '/img/about-walk.jpg', line: 'Everyday kilometres, felt fully.', to: '/product/kairos', cta: 'Walk in Kairos' },
  { img: '/img/life-4.jpg', line: 'Stable, grounded, connected lifts.', to: '/product/origin', cta: 'Train in Origin' },
  { img: '/img/life-5.jpg', line: 'Land soft. Run the way you were built to.', to: '/product/origin', cta: 'Run in Origin' }
]

export default function About() {
  const px = useParallax()
  const rvHead = useReveal()
  const rvQuote = useReveal()

  return (
    <main>
      {/* hero */}
      <section className="about-hero">
        <div className="wrap ah-grid">
          <div className="ah-copy">
            <span className="kicker">Our story</span>
            <h1>Born from a<br /><em>broken</em> stride</h1>
            <p>
              Zen Barefoot began with a runner, an injury, and a question nobody
              in the shoe aisle wanted to answer: what if the problem was the
              shoe itself?
            </p>
          </div>
          <figure className="ah-portrait">
            <div className="frame"><img src="/img/about-founder.jpg" alt="Sahib, founder of Zen Barefoot" /></div>
            <figcaption><b>Sahib</b><span>Founder, Zen Barefoot®</span></figcaption>
          </figure>
        </div>
      </section>

      {/* chapters */}
      <section className="about-chapters">
        <div className="wrap">
          <div className="chapters-head rv" ref={rvHead}>
            <span className="kicker" style={{ color: 'var(--sea)' }}>Five chapters</span>
            <h2>How an injury became<br />India’s first <em>barefoot</em> company</h2>
          </div>
          {CHAPTERS.map((c, i) => (
            <Chapter key={c.title} c={c} i={i} />
          ))}
        </div>
      </section>

      {/* pull quote */}
      <section className="about-quote">
        <figure className="wrap rv" ref={rvQuote}>
          <span className="mark" aria-hidden="true">“</span>
          <blockquote>
            The more cushion there is, the more unnatural your gait — and the
            higher your chances of injury.
          </blockquote>
          <figcaption>Years of medical research, conveniently unmentioned</figcaption>
        </figure>
      </section>

      {/* walk / train / run */}
      <section className="about-verbs" ref={px}>
        {VERBS.map((v) => (
          <div className="verb-banner" key={v.img}>
            <div className="vb-bg" data-speed="-0.35"><img src={v.img} alt="" loading="lazy" /></div>
            <div className="vb-meta">
              <span className="serif">{v.line}</span>
              <Link to={v.to}>{v.cta} →</Link>
            </div>
          </div>
        ))}
      </section>

      {/* closing dune spread */}
      <section className="about-close">
        <div className="ac-bg"><img src="/img/research-hero.jpg" alt="Zen Origin shoes on desert dunes" loading="lazy" /></div>
        <div className="ac-inner">
          <span className="kicker" style={{ color: 'var(--sand)' }}>Welcome to Zen Barefoot</span>
          <h2>Keep moving.<br /><em>Keep exploring.</em></h2>
          <div className="sign">— Sahib &amp; the Zen Barefoot team</div>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/product/origin" className="btn sand">Shop the range <span className="arr">→</span></Link>
            <Link to="/research" className="btn light">Read the research</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function Chapter({ c, i }) {
  const rv = useReveal()
  return (
    <article className={`chapter rv ${c.accent ? 'accent' : ''}`} ref={rv}>
      <div className="ch-num">{String(i + 1).padStart(2, '0')}</div>
      <div>
        <h3>{c.title}</h3>
        <p>{c.body}</p>
        <div className="ch-chips">
          {c.chips.map(([k, v]) => <span key={k}>{k} <b>{v}</b></span>)}
        </div>
      </div>
    </article>
  )
}
