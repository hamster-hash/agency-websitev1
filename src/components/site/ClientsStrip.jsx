import { TRUSTED } from '@/lib/content'
import Counter from './Counter'
import SwipeDots from './SwipeDots'

// "Trusted by" row: three real clients, one real result each.
// Each card is a normal block of text; the short link inside it is
// stretched over the whole card (CSS), so the card stays clickable but
// copy/paste and screen readers get clean sentences.
// Effects live in Motion.jsx: staggered rise, count-up, mouse glow + tilt.
export default function ClientsStrip() {
  return (
    <section className="trusted" aria-labelledby="trusted-title">
      <div className="wrap">
        <h2 className="trusted-label" id="trusted-title" data-trusted-label>
          <span className="line-l" aria-hidden="true" />
          Trusted by local businesses
          <span className="line-r" aria-hidden="true" />
        </h2>
        <div className="trusted-grid" id="trusted-track">
          {TRUSTED.map((c) => (
            <article className="t-card" key={c.id} data-trusted-card data-glow data-tilt="4" data-lift="1" data-cursor="View">
              <div className="t-glow" aria-hidden="true" />
              <div className="t-shine" aria-hidden="true" />
              <header className="t-top">
                <div className="t-badge" data-initials={c.initials} aria-hidden="true" />
                <div>
                  <h3 className="t-name">{c.name}</h3>
                  <p className="t-trade">{c.trade}</p>
                </div>
              </header>
              <div className="t-result">
                {c.stat ? (
                  <p className="t-big">
                    <Counter value={c.stat.to} from={c.stat.from} />{' '}
                    <span>{c.stat.label}</span>
                  </p>
                ) : (
                  <p className="t-big t-text"><span>{c.title}</span></p>
                )}
                <p className="t-sub">{c.body}</p>
              </div>
              <a className="t-more" href={`#case-${c.id}`} aria-label={`Read the ${c.name} case study`}>
                Read the case study<span className="arr" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <SwipeDots targetId="trusted-track" count={TRUSTED.length} label="Client" />
      </div>
    </section>
  )
}
