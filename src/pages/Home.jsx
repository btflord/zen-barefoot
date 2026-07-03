import Showcase from '../sections/Showcase'
import Principles from '../sections/Principles'
import Details from '../sections/Details'
import Rail from '../sections/Rail'
import OriginFeature from '../sections/OriginFeature'
import KairosFeature from '../sections/KairosFeature'
import SoftGoods from '../sections/SoftGoods'
import Sustain from '../sections/Sustain'
import Reviews from '../sections/Reviews'
import SharkTank from '../sections/SharkTank'
import Story from '../sections/Story'
import Marquee from '../components/Marquee'
import { WaveDivider } from '../components/Svgs'

export default function Home() {
  return (
    <main>
      {/* 01 — editorial showcase hero: numbered carousel + offer tiles */}
      <Showcase />

      {/* 02 — black ticker */}
      <div className="strip strip-ink">
        <Marquee items={['Wide toe box', 'Zero drop', '5mm sole', '215g light', 'Made in India', 'Free shipping', 'As seen on Shark Tank']} speed={22} />
      </div>

      {/* 03 — why barefoot: photo-led principle cards */}
      <Principles />

      {/* 04 — dark spec board with real close-ups */}
      <Details />

      {/* 05 — horizontal product rail (scroll-driven) */}
      <Rail />

      {/* 06 — Origin editorial feature, layered parallax collage */}
      <OriginFeature />

      {/* 07 — Kairos sea colour-block with live colourway swap */}
      <KairosFeature />

      {/* 08 — night duo: socks + insoles */}
      <SoftGoods />

      {/* 09 — sustainability, counters + rotating seal */}
      <Sustain />
      <div style={{ background: 'var(--forest)' }}><WaveDivider fill="var(--bone)" /></div>

      {/* 10 — review belt */}
      <Reviews />

      {/* 11 — as seen on Shark Tank India */}
      <SharkTank />

      {/* 12 — full-bleed parallax story CTA */}
      <Story />
    </main>
  )
}
