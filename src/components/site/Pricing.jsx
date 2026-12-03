import { OFFERS, PRICING_NOTE, BOOKING_URL } from '@/lib/content'

export default function Pricing() {
  return (
    <section className="section" id="pricing" style={{ background: 'var(--paper)' }}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Pricing</p>
          <h2>Clear prices. <em className="accent">Start small.</em></h2>
          <p>Every client starts with the audit or Lead Recovery. Sending more leads into a system that loses them is wasted money.</p>
        </div>

        <div className="offers">
          {OFFERS.map((o) => (
            <article className={`offer${o.highlight ? ' highlight' : ''}`} key={o.id} data-reveal>
              {o.highlight && <span className="badge">Most clients start here</span>}
              <h3>{o.name}</h3>
              <p className="promise">{o.promise}</p>
              <p className="price">{o.setup}</p>
              <p className="monthly">{o.monthly ?? 'One-time'}</p>
              <span className="timeline">{o.timeline}</span>
              <ul>{o.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              {o.note && <p className="offer-note">{o.note}</p>}
              <a
                className={`btn ${o.highlight ? 'btn-primary' : 'btn-ghost'}`}
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk about {o.id === 'audit' ? 'an audit' : 'this'} <span className="arrow" aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note">{PRICING_NOTE}</p>
      </div>
    </section>
  )
}
