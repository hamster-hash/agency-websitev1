import { FAQS } from '@/lib/faqs'
import { BOOKING_URL } from '@/lib/content'

// Native <details> accordion: works without JavaScript and with keyboards.
export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <div className="section-head" data-reveal style={{ marginBottom: 0 }}>
          <p className="eyebrow">Questions</p>
          <h2>Straight answers.</h2>
          <p>Anything else, ask on the call. <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--maroon)', fontWeight: 600 }}>Book a time →</a></p>
        </div>
        <div className="faq-list" data-reveal>
          {FAQS.map((f, i) => (
            <details className="faq-item" key={f.q} {...(i === 0 ? { open: true } : {})}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
