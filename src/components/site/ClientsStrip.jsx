import { TRUSTED } from '@/lib/content'
import Counter from './Counter'

// "Trusted by" row: three real clients, one real line each.
// Effects live in Motion.jsx: staggered rise, count-up, mouse glow + tilt.
export default function ClientsStrip() {
  return (
    <section className="trusted" aria-labelledby="trusted-title">
      <div className="wrap">
        <p className="trusted-label" id="trusted-title" data-trusted-label>
          <span className="line-l" /> Trusted by real local businesses <span className="line-r" />
        </p>
        <div className="trusted-grid">
          {TRUSTED.map((c) => (
            <a className="t-card" key={c.id} href={`#case-${c.id}`} data-trusted-card data-glow data-tilt data-cursor="View">
              <span className="t-glow" aria-hidden="true" />
              <span className="t-shine" aria-hidden="true" />
              <span className="t-top">
                <span className="t-badge" aria-hidden="true">{c.initials}</span>
                <span>
                  <b className="t-name">{c.name}</b>
                  <small className="t-trade">{c.trade}</small>
                </span>
              </span>
              <span className="t-result">
                {c.count ? (
                  <span className="t-big">
                    <Counter value={c.count.to} from={c.count.from} />
                    <em>{c.headline}</em>
                  </span>
                ) : (
                  <span className="t-big t-text"><em>{c.headline}</em></span>
                )}
                <small className="t-sub">{c.sub}</small>
              </span>
              <span className="t-more">See what I built <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
