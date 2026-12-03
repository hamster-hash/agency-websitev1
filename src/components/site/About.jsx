import { ABOUT } from '@/lib/content'

// TO ADD YOUR PHOTO: save it as public/raff.jpg and set PHOTO = '/raff.jpg'.
// A real face is the single biggest trust signal on this page.
const PHOTO = null

export default function About() {
  return (
    <section className="section" id="about" style={{ background: 'var(--paper)' }}>
      <div className="wrap about-grid">
        <div className="portrait" data-reveal>
          {PHOTO
            ? <img src={PHOTO} alt="Raff, founder of Reach by Raff" width="680" height="850" loading="lazy" />
            : <span className="initial" aria-hidden="true">R</span>}
        </div>
        <div data-reveal>
          <p className="eyebrow">Who you’ll work with</p>
          <h2>{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="facts">
            {ABOUT.facts.map((f) => (
              <div className="fact" key={f.label}><small>{f.label}</small><b>{f.value}</b></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
