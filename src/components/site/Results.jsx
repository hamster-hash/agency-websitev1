import { CASE_STUDIES, RESULTS_DISCLAIMER } from '@/lib/content'
import Counter from './Counter'

export const GOOGLE_LOOKUP =
  'https://www.google.com/maps/search/?api=1&query=Mother+Modern+Plumbing+Sewer+%26+Drain+6060+N+Central+Expy+Dallas'

function Built({ items, title = 'What I built' }) {
  return (
    <div className="case-built">
      <h4>{title}</h4>
      <ul>{items.map((b) => <li key={b}>{b}</li>)}</ul>
    </div>
  )
}

function CaseHead({ c }) {
  return (
    <div className="case-head">
      <div>
        <p className="case-kicker">{c.industry}{c.place ? ` · ${c.place}` : ''}</p>
        <h3>{c.client}</h3>
        <p className="case-summary">{c.summary}</p>
      </div>
      {c.url && (
        <a className="case-link" href={c.url} target="_blank" rel="noopener noreferrer">
          Visit their site ↗
        </a>
      )}
    </div>
  )
}

export default function Results() {
  const [featured, ...rest] = CASE_STUDIES
  return (
    <section className="section" id="results">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Client results</p>
          <h2>Real businesses. <em className="accent">Real names.</em></h2>
          <p>No stock logos and no made-up numbers. Here’s who I’ve built for and what changed.</p>
        </div>

        <div className="cases">
          <article className="case" id={`case-${featured.id}`} data-reveal>
            <CaseHead c={featured} />
            <div className="case-body">
              <Built items={featured.built} />
              <div className="case-results">
                <h4>What changed</h4>
                <div className="result-grid">
                  {featured.results.map((r) => (
                    <div className="result" key={r.label}>
                      <Counter value={r.value} from={r.from ?? 0} decimals={r.decimals ?? 0} prefix={r.prefix} suffix={r.suffix} />
                      <span>{r.label}</span>
                    </div>
                  ))}
                </div>
                {featured.note && <p className="case-note">{featured.note}</p>}
                <div className="case-proof">
                  <figure>
                    <img src="/proof/gbp-before.png" alt="Google profile before: 3.8 stars, 47 reviews" width="492" height="144" loading="lazy" />
                    <figcaption>Before · April 2026</figcaption>
                  </figure>
                  <figure>
                    <img src="/proof/gbp-after.png" alt="Google profile today: 4.9 stars, 351 reviews" width="492" height="144" loading="lazy" />
                    <figcaption>Today</figcaption>
                  </figure>
                </div>
                <p className="case-note">
                  <a className="case-link" href={GOOGLE_LOOKUP} target="_blank" rel="noopener noreferrer">
                    Look them up on Google ↗
                  </a>
                </p>
              </div>
            </div>
          </article>

          <div className="cases-pair">
            {rest.map((c) => (
              <article className="case compact" id={`case-${c.id}`} key={c.id} data-reveal>
                <CaseHead c={c} />
                <div className="case-body"><Built items={c.built} /></div>
              </article>
            ))}
          </div>
        </div>

        <p className="disclaimer">{RESULTS_DISCLAIMER}</p>
      </div>
    </section>
  )
}
