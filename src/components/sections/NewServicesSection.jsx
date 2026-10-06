'use client'
// components/sections/NewServicesSection.jsx
// ============================================================
// WHAT'S NEW IN 2026. Three fresh angles no legacy agency pitches.
// AI Visibility · Review Defense · Google Profile Overhaul
//
// KEY TWEAKS:
//   - Edit SERVICES array to change copy / stats
// ============================================================

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    tag:  'AI Visibility',
    stat: '45%',
    statLabel: 'of consumers now ask ChatGPT for local recommendations',
    headline: 'When ChatGPT names a business in your city, is it you?',
    body: 'Only ~1% of local businesses show up in AI answers. I test where AI sends your customers (Perplexity, ChatGPT, Gemini) and fix the signals that put you there.',
  },
  {
    tag:  'Review Defense',
    stat: '20',
    statLabel: 'fake one-stars can freeze your Google profile overnight',
    headline: 'If your profile gets attacked tomorrow, what’s your plan?',
    body: 'Google now auto-freezes profiles hit by fake review attacks. Most owners have zero defense. You’ll have monitoring, flagging workflow, and a documented recovery path.',
  },
  {
    tag:  'GBP Overhaul',
    stat: '7×',
    statLabel: 'more clicks go to complete Google Business profiles',
    headline: 'Your profile is probably half-finished, and you can’t see it.',
    body: 'Complete profiles get 7× more clicks and 70% more visits. Most are missing categories, services, products, Q&A, and posts. I rebuild the whole thing in a week.',
  },
]

const NewServicesSection = () => {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardRefs   = useRef([])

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

      gsap.from(cardRefs.current.filter(Boolean), {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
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
      id="new-2026"
      ref={sectionRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #110F0A 0%, #18140E 50%, #0E0C08 100%)',
        borderTop: '1px solid var(--color-border)',
        paddingTop: 'var(--space-32)',
        paddingBottom: 'var(--space-32)',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headingRef} style={{ marginBottom: 'var(--space-16)', maxWidth: '820px' }}>
          <p className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
            {'// new in 2026'}
          </p>
          <h2 className="text-display" style={{
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            lineHeight: 1.08,
          }}>
            What’s new in 2026 that your{' '}
            <em className="text-display-italic" style={{ color: 'var(--color-accent)' }}>
              last agency
            </em>
            {' '}never mentioned.
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.98rem, 1.3vw, 1.1rem)',
            color: 'var(--color-text-dim)',
            marginTop: 'var(--space-6)',
            lineHeight: 1.6,
          }}>
            The ground shifted in the last 18 months. These three are where the money is leaking most, and nobody is sealing them.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 'clamp(20px, 2.4vw, 32px)',
        }} className="new-services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              ref={el => cardRefs.current[i] = el}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--color-border)',
                borderRadius: 'clamp(14px, 1.4vw, 20px)',
                padding: 'clamp(26px, 2.8vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(14px, 1.6vw, 20px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span className="text-mono" style={{
                fontSize: '0.65rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
              }}>
                {s.tag}
              </span>

              <div>
                <div className="text-display" style={{
                  fontSize: 'clamp(2.6rem, 5vw, 4rem)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                }}>
                  {s.stat}
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  color: 'var(--color-text-dim)',
                  marginTop: '8px',
                  lineHeight: 1.4,
                }}>
                  {s.statLabel}
                </p>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(1.1rem, 1.6vw, 1.4rem)',
                lineHeight: 1.25,
                color: 'var(--color-text-primary)',
                margin: 0,
              }}>
                {s.headline}
              </h3>

              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.96rem',
                color: 'var(--color-text-dim)',
                lineHeight: 1.6,
                margin: 0,
              }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) {
          .new-services-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .new-services-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

export default NewServicesSection
