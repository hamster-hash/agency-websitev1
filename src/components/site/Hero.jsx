import { HERO, FEATURED_PROOF, BOOKING_URL } from '@/lib/content'
import Stars from './Stars'
import Counter from './Counter'
import { GOOGLE_LOOKUP } from './Results'
import Waves from './Waves'

export default function Hero() {
  const p = FEATURED_PROOF
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true"><Waves preset="light" speed={0.25} /></div>
      <div className="hero-fade" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow" data-hero-fade>{HERO.eyebrow}</p>
          <h1>
            {HERO.title.map((line, i) => (
              <span className="line" key={i}>
                <span>{i === HERO.title.length - 1 ? <em className="accent">{line}</em> : line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub" data-hero-fade>{HERO.sub}</p>
          <div className="hero-ctas" data-hero-fade>
            <a className="btn btn-primary" data-magnetic href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {HERO.primaryCta} <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href="#results">{HERO.secondaryCta}</a>
          </div>
          <p className="hero-meta" data-hero-fade>
            <span>Live in 14 days or setup fee back</span>
            <span>You keep your phone number</span>
            <span>No long contracts</span>
          </p>
        </div>

        <aside className="proof-card" data-hero-card data-tilt aria-label="Client result">
          <span className="tag">Real client result</span>
          <p className="proof-client">{p.client}</p>
          <p className="proof-place">{p.place} · Google Business Profile</p>
          <div className="proof-rows">
            <div className="proof-row">
              <div>
                <p className="when">{p.before.label}</p>
                <div className="stars">
                  <span className="rating">{p.before.rating.toFixed(1)}</span>
                  <Stars rating={p.before.rating} />
                </div>
              </div>
              <div className="count"><b>{p.before.reviews}</b><small>reviews</small></div>
            </div>
            <div className="proof-row after">
              <div>
                <p className="when">{p.after.label}</p>
                <div className="stars">
                  <span className="rating">
                    <Counter value={p.after.rating} from={p.before.rating} decimals={1} />
                  </span>
                  <Stars rating={p.after.rating} from={p.before.rating} />
                </div>
              </div>
              <div className="count">
                <Counter value={p.after.reviews} from={p.before.reviews} />
                <small>reviews</small>
              </div>
            </div>
          </div>
          <p className="proof-foot">
            <a href={GOOGLE_LOOKUP} target="_blank" rel="noopener noreferrer">Check it on Google ↗</a>
            <a href="#results">Full story →</a>
          </p>
        </aside>
      </div>
    </section>
  )
}
