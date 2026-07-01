import { useReveal } from '../hooks/useMotion'

/**
 * Principles — the three barefoot fundamentals, shown on the real
 * product photography instead of diagrams.
 */
const CARDS = [
  {
    num: '01',
    flag: 'TOP VIEW',
    title: 'Wide toe box',
    body: 'A foot-shaped last with room for every toe to splay, grip and balance — the way feet work when nothing squeezes them.',
    img: '/img/kairos-sea-top.jpg',
    alt: 'Top view of Zen Kairos showing the wide, foot-shaped toe box'
  },
  {
    num: '02',
    flag: 'SIDE PROFILE',
    title: 'Zero drop',
    body: 'Heel and forefoot sit perfectly level. Ankles, knees, hips and spine stack naturally — no wedge tipping you forward.',
    img: '/img/kairos-white-side.png',
    alt: 'Side profile of Zen Kairos showing the completely flat, level sole'
  },
  {
    num: '03',
    flag: 'OUTSOLE',
    title: '5mm ground feel',
    body: 'A thin, flexible gum-rubber sole. Enough to protect from glass and gravel, thin enough to feel every surface you move over.',
    img: '/img/kairos-sole.jpg',
    alt: 'Close-up of the Zen Kairos gum rubber outsole tread'
  }
]

export default function Principles() {
  const rv = useReveal()

  return (
    <section className="principles" id="philosophy">
      <div className="wrap">
        <div className="pr-head rv" ref={rv}>
          <h2>Why <em>barefoot</em></h2>
          <p className="pr-note">
            Three principles, no gimmicks — each one visible on the shoe itself.
          </p>
        </div>
        <div className="pr-grid">
          {CARDS.map((c) => <Card key={c.num} c={c} />)}
        </div>
      </div>
    </section>
  )
}

function Card({ c }) {
  const rv = useReveal()
  return (
    <article className="pr-card rv" ref={rv}>
      <div className="pr-media">
        <img src={c.img} alt={c.alt} loading="lazy" />
        <span className="pr-flag">{c.flag}</span>
      </div>
      <div className="pr-panel">
        <span className="pr-num">{c.num} — PRINCIPLE</span>
        <h3>{c.title}</h3>
        <p>{c.body}</p>
      </div>
    </article>
  )
}
