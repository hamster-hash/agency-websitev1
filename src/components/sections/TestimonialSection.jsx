'use client'
// components/sections/TestimonialSection.jsx
// ============================================================
// PROOF OVER PROMISES
// Honest replacement for anonymous testimonials. Two blocks:
//   1. "First 5 US clients at cost" offer (clear, named, numbered)
//   2. Live audit Loom embed (process proof > social proof)
//
// KEY TWEAKS:
//   - LOOM_URL      → paste a Loom share link to embed a real audit
//   - OFFER_COUNT   → how many at-cost slots remain
// ============================================================

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── CONTENT ────────────────────────────────────────────────
// Replace LOOM_URL with a real audit walkthrough. Until then the
// placeholder reads as "video coming" so we never fake proof.
const LOOM_URL     = '' // e.g. 'https://www.loom.com/embed/XXXXXXXX'
const LOOM_LENGTH  = '3:30'
const OFFER_COUNT  = 5

const TestimonialSection = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const blockRefs  = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        },
      })

      gsap.from(blockRefs.current.filter(Boolean), {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="proof"
      ref={sectionRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #0C0709 0%, #100A0E 50%, #0A0608 100%)',
        paddingTop:    'var(--space-32)',
        paddingBottom: 'var(--space-32)',
        borderTop:     '1px solid var(--color-border)',
        overflow: 'hidden',
      }}
    >
      {/* ambient halos */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '10%', left: '5%',
        width: 520, height: 520,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167,139,250,0.10) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '5%', right: '5%',
        width: 460, height: 460,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,244,0,0.08) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
      }} />

      {/* heading */}
      <div
        ref={headingRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 48px)',
          marginBottom: 'var(--space-16)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(245,242,236,0.4)',
          marginBottom: '18px',
        }}>
          {'// proof over promises'}
        </p>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
          fontSize: 'clamp(2.6rem, 6.5vw, 5rem)',
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
          color: 'var(--color-text-primary)',
          maxWidth: '900px',
        }}>
          I’m new, and{' '}
          <em style={{
            fontStyle: 'italic',
            color: 'var(--color-accent)',
          }}>
            I’m not hiding it.
          </em>
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   'clamp(0.98rem, 1.4vw, 1.15rem)',
          color:      'var(--color-text-dim)',
          maxWidth:   '680px',
          marginTop:  '18px',
          lineHeight: 1.6,
        }}>
          No anonymous case studies, no stock logos, no made-up metrics. Here’s
          the deal instead. And here’s the work, on video.
        </p>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 clamp(20px, 4vw, 48px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'clamp(24px, 3vw, 40px)',
        position: 'relative',
        zIndex: 1,
      }} className="proof-grid">

        {/* ── Block 1: Founding-client offer ───────────────────── */}
        <div
          ref={el => blockRefs.current[0] = el}
          style={{
            background:   'rgba(200,244,0,0.04)',
            border:       '1px solid rgba(200,244,0,0.25)',
            borderRadius: 'clamp(14px, 1.4vw, 20px)',
            padding:      'clamp(28px, 3vw, 44px)',
            display:      'flex',
            flexDirection:'column',
            gap:          'clamp(16px, 2vw, 24px)',
          }}
        >
          <p className="text-mono" style={{
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
          }}>
            {`// founding ${OFFER_COUNT} · US only`}
          </p>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)',
            lineHeight: 1.15,
            color: 'var(--color-text-primary)',
            margin: 0,
          }}>
            My first {OFFER_COUNT} US clients get{' '}
            <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>
              full systems at cost
            </em>
            {' '}in exchange for one thing: your real name, your real numbers, published when we win.
          </h3>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.95rem, 1.1vw, 1.02rem)',
            color: 'var(--color-text-dim)',
            lineHeight: 1.5,
          }}>
            <li style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: 'var(--color-accent)' }}>→</span>
              Full build. At cost. No ceremony.
            </li>
            <li style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: 'var(--color-accent)' }}>→</span>
              Published case study with named owner and real numbers.
            </li>
            <li style={{ display: 'flex', gap: '12px' }}>
              <span style={{ color: 'var(--color-accent)' }}>→</span>
              One per city, per industry. US only.
            </li>
          </ul>
          <a
            href="#cta"
            className="btn-primary"
            style={{ alignSelf: 'flex-start', marginTop: '6px' }}
          >
            → Apply for a founding slot
          </a>
        </div>

        {/* ── Block 2: Live audit Loom ─────────────────────────── */}
        <div
          ref={el => blockRefs.current[1] = el}
          style={{
            background:   'rgba(255,255,255,0.02)',
            border:       '1px solid var(--color-border)',
            borderRadius: 'clamp(14px, 1.4vw, 20px)',
            padding:      'clamp(28px, 3vw, 44px)',
            display:      'flex',
            flexDirection:'column',
            gap:          'clamp(16px, 2vw, 24px)',
          }}
        >
          <p className="text-mono" style={{
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(245,242,236,0.5)',
          }}>
            {'// watch a real audit'}
          </p>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)',
            lineHeight: 1.15,
            color: 'var(--color-text-primary)',
            margin: 0,
          }}>
            While those build, see exactly{' '}
            <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>
              what I do
            </em>.
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.95rem, 1.1vw, 1.02rem)',
            color: 'var(--color-text-dim)',
            lineHeight: 1.6,
            margin: 0,
          }}>
            {LOOM_LENGTH} walkthrough of a live US business tested end-to-end.
            Missed-call test, form test, Google profile scored, ChatGPT visibility
            checked. Disclosed and un-edited.
          </p>

          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            background: '#000',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {LOOM_URL ? (
              <iframe
                src={LOOM_URL}
                frameBorder="0"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                }}
                title="Live business audit walkthrough"
              />
            ) : (
              <div style={{
                textAlign: 'center',
                padding: 'clamp(20px, 3vw, 40px)',
                color: 'rgba(245,242,236,0.5)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
              }}>
                <div style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  border: '1px solid rgba(200,244,0,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px',
                  color: 'var(--color-accent)',
                  fontSize: '1.6rem',
                }}>▶</div>
                Audit walkthrough. Recording this week.
                <br/>
                <span style={{ opacity: 0.7 }}>Drop a Loom URL in LOOM_URL to embed.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .proof-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default TestimonialSection
