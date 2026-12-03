import { HERO, FEATURED_PROOF, BOOKING_URL } from '@/lib/content'
import Stars from './Stars'
import Counter from './Counter'
import Waves from './Waves'
import HeroRotator from './HeroRotator'
import HeroFeed from './HeroFeed'
import { GOOGLE_LOOKUP } from './Results'

// Each word gets its own mask so Motion.jsx can raise them one by one.
// Real spaces sit between words and lines, so copy/paste, screen
// readers and Google all read a normal sentence.
function Words({ text }) {
  const words = text.split(' ')
  return words.map((w, i) => (
    <span key={i}>
      <span className="w"><span>{w}</span></span>
      {i < words.length - 1 ? ' ' : ''}
    </span>
  ))
}

export default function Hero() {
  const p = FEATURED_PROOF
  const last = HERO.title.length - 1
  return (
    <section className="hero" id="top" data-spotlight>
      <div className="hero-bg" aria-hidden="true"><Waves preset="light" speed={0.25} /></div>
      <div className="hero-fade" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />
      <div className="hero-orbs" aria-hidden="true"><i /><i /><i /></div>

      <div className="wrap hero-grid" data-hero-content>
        <div>
          <p className="eyebrow hero-eyebrow" data-hero-fade>
            {HERO.eyebrow}&nbsp;<HeroRotator words={HERO.rotator} />
          </p>
          <h1>
            {HERO.title.map((line, i) => (
              <span className={`line${i === last ? ' accent-line' : ''}`} key={i}>
                {i === last ? (
                  <em className="accent">
                    <Words text={line} />
                    <svg className="scribble" viewBox="0 0 520 24" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M4 16 C 90 4, 180 22, 270 12 S 440 6, 516 14" pathLength="1" />
                    </svg>
                  </em>
                ) : (
                  <Words text={line} />
                )}
                {i < last ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className="hero-sub" data-hero-fade>{HERO.sub}</p>
          <div className="hero-ctas" data-hero-fade>
            <a className="btn btn-primary btn-shine" data-magnetic href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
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

        <div className="hero-right">
          <HeroFeed />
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
      </div>

      <a href="#problem" className="scroll-cue" aria-label="Scroll to the next section" data-hero-fade>
        <span /> Scroll
      </a>
    </section>
  )
}
