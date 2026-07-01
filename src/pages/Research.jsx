import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useMotion'

/* Studies curated on zenbarefoot.com/pages/barefoot-research —
   summarised here with links to the original sources. */
const STUDIES = [
  {
    year: 2010,
    title: 'The Barefoot Professor',
    src: ['Daniel Lieberman', 'Harvard · Nature'],
    take: 'Barefoot runners land on the forefoot, avoiding the jarring heel-strike impact that shoes encourage.',
    tags: ['Running', 'Biomechanics'],
    link: 'https://www.nature.com/articles/nature08723'
  },
  {
    year: 2019,
    title: 'Barefoot Walking',
    src: ['Dan Lieberman', 'Harvard'],
    take: 'Walking without cushioning preserves natural gait and foot sensitivity without extra injury risk.',
    tags: ['Walking'],
    link: 'https://scholar.harvard.edu/files/dlieberman/files/2012c.pdf'
  },
  {
    year: 2015,
    title: 'Minimalist Footwear & Running Efficiency',
    src: ['Adolescent XC runners', 'NCBI'],
    take: 'Minimalist shoes showed immediate biomechanical benefits over heavily cushioned trainers — better mechanics, better efficiency.',
    tags: ['Running', 'Performance'],
    link: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4482302/'
  },
  {
    year: 2024,
    title: 'The Shoe Effect',
    src: ['Melker Svärd · myfootfunction', 'Sri Lanka field study'],
    take: 'The largest independent study of modern shoes’ effect on feet — a month with the Veddah people, documenting what never-shod feet look like.',
    tags: ['Field study', 'Population'],
    link: 'https://twitter.com/melkersvard/status/1787923134097629507'
  },
  {
    year: 2019,
    title: 'Runners in Barefoot Shoes Gain Strength',
    src: ['PubMed'],
    take: 'Runners logging distance in minimalist shoes measurably strengthened their plantar flexors — the muscles that power the foot.',
    tags: ['Strength', 'Running'],
    link: 'https://pubmed.ncbi.nlm.nih.gov/30102872/'
  },
  {
    year: 1958,
    title: 'People Who Have Never Worn Shoes',
    src: ['India & China survey'],
    take: 'Never-shod populations show remarkably few foot defects — and a far greater natural range of foot motion.',
    tags: ['Population', 'Foot health'],
    link: 'https://borntolivebarefoot.org/wp-content/uploads/2020/02/Survey-in-China...-.pdf'
  },
  {
    year: 2022,
    title: 'Medial Arch: Barefoot vs Shod Running',
    src: ['Dual fluoroscopic imaging', 'PMC'],
    take: 'Barefoot conditions let the arch muscles work more naturally, reducing stress across the arch’s full range of movement.',
    tags: ['Biomechanics', 'Arch'],
    link: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9274304/'
  }
]

export default function Research() {
  const rvIntro = useReveal()
  const rvTake = useReveal()

  return (
    <main>
      {/* hero */}
      <section className="res-hero">
        <div className="rh-bg"><img src="/img/mobility.jpg" alt="Silhouette stretching barefoot on a wooden floor" /></div>
        <div className="wrap rh-inner">
          <span className="kicker">The science, not the hype</span>
          <h1>Barefoot<br /><em>research.</em></h1>
          <p>
            The research on barefoot living is young — but as more people step out
            of cushioned shoes, bigger institutions keep asking the same question:
            is this how we were meant to move? Start here.
          </p>
        </div>
      </section>

      {/* intro */}
      <section className="res-intro">
        <div className="wrap ri-grid rv" ref={rvIntro}>
          <div>
            <span className="kicker" style={{ color: 'var(--sea)' }}>Why we publish this</span>
            <h2>We’d rather show you<br />the <em>evidence</em></h2>
          </div>
          <p>
            Every claim we make about wide toe boxes, zero drop and thin soles
            traces back to published research — from Harvard biomechanics labs to
            field studies with never-shod communities. Read the studies, form your
            own view, then decide what goes on your feet.
          </p>
        </div>
      </section>

      {/* studies */}
      <section className="res-list">
        <div className="wrap">
          <div className="res-grid">
            {STUDIES.map((s, i) => <Study key={s.title} s={s} i={i} />)}
          </div>
        </div>
      </section>

      {/* takeaways */}
      <section className="res-take">
        <div className="wrap rv" ref={rvTake}>
          <h2>What it <em>adds up to</em></h2>
          <div className="take-grid">
            <div className="take">
              <b>Cushion changes <i>your gait</i></b>
              <p>Thick heels invite hard heel-strikes and unnatural stride mechanics — the very pattern linked to repetitive injury.</p>
            </div>
            <div className="take">
              <b>Barefoot builds <i>strength</i></b>
              <p>Feet that work — flexing, splaying, gripping — grow stronger arches and plantar muscles instead of outsourcing the job to foam.</p>
            </div>
            <div className="take">
              <b>Never-shod feet <i>stay healthy</i></b>
              <p>Populations that grew up without shoes show fewer deformities and a wider natural range of motion.</p>
            </div>
          </div>
          <p className="res-note">
            We keep adding research as it’s published. Found a study we missed?{' '}
            <a href="mailto:hello@zenbarefoot.com">Share it with us</a> — let’s learn together.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="pdp-cross">
        <div className="wrap xs-grid">
          <div className="xs-media"><img src="/img/life-1.jpg" alt="Zen Origin on desert sand" loading="lazy" /></div>
          <div>
            <span className="kicker" style={{ color: 'var(--forest)' }}>Theory, meet practice</span>
            <h2>Feel the research<br />on your feet</h2>
            <div className="serif-line">Wide toe box. Zero drop. 5mm sole. Exactly what the studies describe.</div>
            <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/product/origin" className="btn">Shop Origin <span className="arr">→</span></Link>
              <Link to="/#philosophy" className="btn ghost">See the philosophy</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Study({ s, i }) {
  const rv = useReveal()
  return (
    <article className="study rv" ref={rv}>
      <div className="st-top">
        <span className="st-num">{String(i + 1).padStart(2, '0')}</span>
        <div className="st-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
      <h3>{s.title}</h3>
      <div className="st-src">{s.src.join(' · ')} · <b>{s.year}</b></div>
      <div className="st-take">{s.take}</div>
      <a className="st-link" href={s.link} target="_blank" rel="noreferrer">
        Read the study ↗
      </a>
    </article>
  )
}
