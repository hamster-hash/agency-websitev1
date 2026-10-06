'use client'
// components/sections/GuaranteeSection.jsx
// ============================================================
// GUARANTEE SECTION. Hard, written-in-contract promise.
// Sits right before the final CTA to kill risk aversion.
//
// KEY TWEAKS:
//   - Guarantee copy → GUARANTEE_HEADLINE / GUARANTEE_BODY
//   - Exclusivity    → EXCLUSIVITY_BODY
// ============================================================

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const GuaranteeSection = () => {
  const sectionRef = useRef(null)
  const cardRefs   = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRefs.current.filter(Boolean), {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="guarantee"
      ref={sectionRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #0A0C10 0%, #0C0E12 100%)',
        borderTop: '1px solid var(--color-border)',
        paddingTop: 'var(--space-32)',
        paddingBottom: 'var(--space-32)',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <p className="section-label" style={{ marginBottom: 'var(--space-10)' }}>
          {'// the guarantee, in writing'}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'clamp(20px, 3vw, 36px)',
        }} className="guarantee-grid">

          {/* ── Card 1: Performance guarantee ─────────────────── */}
          <div
            ref={el => cardRefs.current[0] = el}
            style={{
              background:   'rgba(200,244,0,0.04)',
              border:       '1px solid rgba(200,244,0,0.25)',
              borderRadius: 'clamp(14px, 1.4vw, 20px)',
              padding:      'clamp(28px, 3vw, 44px)',
              display:      'flex',
              flexDirection:'column',
              gap:          '18px',
            }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
            }}>
              <span style={{
                width: 8, height: 8,
                borderRadius: '50%',
                background: 'var(--color-accent)',
                boxShadow: '0 0 10px rgba(200,244,0,0.6)',
              }} />
              in the contract, not the pitch
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)',
              lineHeight: 1.2,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}>
              If your missed-call text-back doesn’t recover{' '}
              <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>
                at least 3 real leads in 30 days
              </em>
              {' '}month two is free.
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.1vw, 1.02rem)',
              color: 'var(--color-text-dim)',
              lineHeight: 1.6,
              margin: 0,
            }}>
              Written into the contract. Not in the sales pitch. Not “results may vary.”
              A number, a deadline, and a consequence.
            </p>
          </div>

          {/* ── Card 2: Exclusivity rule ─────────────────────── */}
          <div
            ref={el => cardRefs.current[1] = el}
            style={{
              background:   'rgba(255,255,255,0.02)',
              border:       '1px solid var(--color-border)',
              borderRadius: 'clamp(14px, 1.4vw, 20px)',
              padding:      'clamp(28px, 3vw, 44px)',
              display:      'flex',
              flexDirection:'column',
              gap:          '18px',
            }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(245,242,236,0.6)',
            }}>
              <span style={{
                width: 8, height: 8,
                borderRadius: '50%',
                background: 'rgba(245,242,236,0.6)',
              }} />
              one more thing
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)',
              lineHeight: 1.2,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}>
              I take{' '}
              <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>
                one client per city, per industry.
              </em>
              {' '}If I work with you, I can’t work with your competitor.
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.95rem, 1.1vw, 1.02rem)',
              color: 'var(--color-text-dim)',
              lineHeight: 1.6,
              margin: 0,
            }}>
              That’s the deal. It keeps the work honest, the attention undivided,
              and the moat around your business real.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .guarantee-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default GuaranteeSection
