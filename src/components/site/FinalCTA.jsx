import { NEXT_STEPS, CONTACT, BOOKING_URL } from '@/lib/content'

export default function FinalCTA() {
  return (
    <section className="section final" id="contact">
      <div className="wrap">
        <div data-reveal>
          <h2>Find out how many jobs you’re losing. <em className="accent" style={{ color: 'var(--sand)' }}>Free.</em></h2>
          <p className="lead">A 30-minute call. No slides and no pressure. You’ll leave knowing where your leads leak, whether you hire me or not.</p>
          <a className="btn btn-primary" data-magnetic href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book your free call <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="steps">
          {NEXT_STEPS.map((s, i) => (
            <div className="step" key={s.title} data-reveal>
              <span className="n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>

        <p className="contact-row" data-reveal>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          <a href={`sms:${CONTACT.phoneTel}`}>Text me</a>
          <span>{CONTACT.hours}</span>
        </p>
      </div>
    </section>
  )
}
