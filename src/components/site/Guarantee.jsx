import { GUARANTEE } from '@/lib/content'

export default function Guarantee() {
  return (
    <section className="section" id="guarantee">
      <div className="wrap">
        <div className="guarantee-card" data-reveal>
          <div className="seal" data-seal aria-hidden="true">
            <div><b>14</b><small>days or<br />money back</small></div>
          </div>
          <div>
            <p className="eyebrow">The guarantee</p>
            <h2>{GUARANTEE.title}</h2>
            <p>{GUARANTEE.body}</p>
          </div>
        </div>
        <div className="terms">
          {GUARANTEE.terms.map((t) => (
            <article className="term" key={t.title} data-reveal>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
