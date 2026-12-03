import { GUARANTEE } from '@/lib/content'

export default function Guarantee() {
  return (
    <section className="section" id="guarantee">
      <div className="wrap">
        <div className="guarantee-card" data-reveal>
          <div className="seal-wrap" aria-hidden="true">
            <svg className="seal-ring" viewBox="0 0 200 200">
              <defs><path id="sealCircle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
              <text><textPath href="#sealCircle" textLength="508" lengthAdjust="spacing">LIVE IN 14 DAYS · OR YOUR SETUP FEE BACK · IN WRITING ·</textPath></text>
            </svg>
            <div className="seal" data-seal>
              <div><b>14</b><small>days or<br />money back</small></div>
            </div>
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
