import { useReveal } from '../hooks/useMotion'

/**
 * Details — dark spec board: the numbers that matter, next to real
 * close-up photography of the construction.
 */
export default function Details() {
  const rv = useReveal()
  const rvPhotos = useReveal()

  return (
    <section className="details" id="details">
      <div className="wrap dt-grid">
        <div className="dt-copy rv" ref={rv}>
          <span className="kicker">Built with intent</span>
          <h2>The numbers<br />your feet <em>notice</em></h2>
          <p>
            Every Zen shoe is reduced to what matters: an all-rubber outsole
            with lab-tested grip, a removable 98%-recycled insole, and an upper
            that moves exactly as much as you do.
          </p>
          <div className="dt-stats">
            <div className="dt-stat"><b>5<i>MM</i></b><span>Sole thickness — protection with ground feel</span></div>
            <div className="dt-stat"><b>0<i>MM</i></b><span>Heel-to-toe drop — level by design</span></div>
            <div className="dt-stat"><b>215<i>G</i></b><span>Per shoe (EU 42) — you'll forget them</span></div>
            <div className="dt-stat"><b>98<i>%</i></b><span>Recycled PU insole foam</span></div>
          </div>
        </div>

        <div className="dt-photos rv" ref={rvPhotos}>
          <figure className="dt-photo tall">
            <img src="/img/kairos-detail.jpg" alt="Stack of Zen Kairos in black, white and sea showing the thin gum soles" loading="lazy" />
            <figcaption>5mm gum soles — the whole stack</figcaption>
          </figure>
          <figure className="dt-photo wide">
            <img src="/img/origin-white-sole.png" alt="Close-up of the Zen Origin flexible sole curve" loading="lazy" />
            <figcaption>Flex point — Origin outsole</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
