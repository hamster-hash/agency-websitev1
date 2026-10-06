'use client'
// components/sections/PhilosophySection.jsx
// ============================================================
// PHILOSOPHY SECTION - "Why I'm Different"
// Two parts:
//   1. Large editorial quote with GSAP word-split reveal
//   2. Horizontal marquee ticker strip in accent color
//
// KEY TWEAKS:
//   - Quote text      → edit QUOTE_PARTS array
//   - Ticker items    → edit TICKER_ITEMS array
//   - Ticker speed    → edit animation duration in .marquee-track CSS
//   - Background grid → toggle the grid overlay div
// ============================================================

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── CONTENT ────────────────────────────────────────────────

// Quote broken into lines for fine-grained animation control
const QUOTE_PARTS = [
  { text: "We don't sell websites.",       accent: false },
  { text: "We don't sell automations.",    accent: false },
  { text: 'We sell the quiet',             accent: false },
  { text: 'transformation',                accent: true  },
  { text: 'your business',                 accent: false },
  { text: 'has been quietly begging for.', accent: true  },
]

// ─────────────────────────────────────────────────────────────

const PhilosophySection = () => {
  const quoteRef  = useRef(null)
  const lineRefs  = useRef([])

  // ─── Staggered line reveal on scroll ────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = lineRefs.current.filter(Boolean)

      gsap.fromTo(lines,
        { opacity: 0, y: 50 },
        {
          opacity:  1,
          y:        0,
          duration: 0.8,
          ease:     'power3.out',
          stagger:  0.15,
          scrollTrigger: {
            trigger: quoteRef.current,
            start:   'top 70%',
          }
        }
      )
    }, quoteRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="philosophy" style={{
      background:     'linear-gradient(175deg, #0C0A14 0%, #100C18 40%, #0B0A12 100%)',
      borderTop:      '1px solid var(--color-border)',
      paddingTop:     'var(--space-32)',
      paddingBottom:  'var(--space-32)',
      overflow:       'hidden',
      position:       'relative',
    }}>
      {/* ── Large Background Text (decorative) ───────────────── */}
      <div aria-hidden="true" style={{
        position:   'absolute',
        top:        '50%',
        left:       '50%',
        transform:  'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize:   'clamp(4rem, 12vw, 13rem)',
        fontWeight: 900,
        color:      'var(--color-text-ghost)',
        opacity:    0.12,
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
        lineHeight: 1,
        letterSpacing: '-0.04em',
      }}>
        TRANSFORM
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* ── Section Label ──────────────────────────────────── */}
        <p className="section-label" style={{ marginBottom: 'var(--space-12)' }}>
          {'// the philosophy'}
        </p>

        {/* ── Editorial Quote ────────────────────────────────── */}
        <blockquote ref={quoteRef} style={{ maxWidth: '900px' }}>
          {QUOTE_PARTS.map((part, idx) => (
            <div
              key={idx}
              ref={el => lineRefs.current[idx] = el}
              style={{ overflow: 'hidden', paddingBottom: '0.05em', opacity: 0 }}
            >
              <span
                className={part.accent ? 'text-display-italic' : 'text-display'}
                style={{
                  display:    'block',
                  fontSize:   'clamp(2rem, 4.5vw, 4rem)',
                  lineHeight: 1.15,
                  color:      part.accent ? 'var(--color-accent)' : 'var(--color-text-primary)',
                }}
              >
                {part.text}
              </span>
            </div>
          ))}
        </blockquote>

        {/* ── YouTube Plug ─────────────────────────────────────── */}
        <div style={{
          marginTop:    'var(--space-12)',
          padding:      'var(--space-8)',
          border:       '1px solid rgba(200,244,0,0.15)',
          borderRadius: '4px',
          background:   'rgba(200,244,0,0.03)',
          maxWidth:     '700px',
        }}>
          <p className="text-mono" style={{
            fontSize: 'var(--text-base)',
            color:    'var(--color-text-secondary)',
            lineHeight: 1.6,
          }}>
            I also make content on YouTube to teach you business in a fun way.
            They call me <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>Sensei</span> over there.
          </p>
          <a
            href="https://www.youtube.com/@sensei_raff"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display:       'inline-flex',
              alignItems:    'center',
              gap:           '10px',
              marginTop:     'var(--space-4)',
              padding:       '10px 20px',
              background:    '#FF0000',
              color:         '#fff',
              borderRadius:  '4px',
              fontFamily:    'var(--font-mono)',
              fontSize:      'var(--text-sm)',
              fontWeight:    600,
              letterSpacing: '0.04em',
              textDecoration: 'none',
              transition:    'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor">
              <path d="M19.615 2.184A2.516 2.516 0 0017.847.418C16.28 0 10 0 10 0S3.72 0 2.153.418A2.516 2.516 0 00.385 2.184 26.386 26.386 0 000 7a26.386 26.386 0 00.385 4.816A2.516 2.516 0 002.153 13.582C3.72 14 10 14 10 14s6.28 0 7.847-.418a2.516 2.516 0 001.768-1.766A26.386 26.386 0 0020 7a26.386 26.386 0 00-.385-4.816zM8 10V4l5.196 3L8 10z"/>
            </svg>
            Watch on YouTube
          </a>
        </div>

        {/* ── Mission line ────────────────────────────────────── */}
        <div style={{
          marginTop: 'var(--space-16)',
          maxWidth:  '820px',
        }}>
          <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
            {'// the mission'}
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize:   'clamp(1.4rem, 2.4vw, 2.1rem)',
            lineHeight: 1.3,
            color:      'var(--color-text-primary)',
            letterSpacing: '-0.01em',
          }}>
            our mission is to help business owners, so they can run their
            {' '}<em style={{ color: 'var(--color-accent)' }}>dreams</em> smoothly.
          </p>
        </div>

        {/* ── 3 pillars: TLT (Trust · Locality · Transparency) ── */}
        <div style={{
          marginTop: 'var(--space-16)',
          padding:   'var(--space-8)',
          border:    '1px solid rgba(200,244,0,0.15)',
          borderRadius: '4px',
          background: 'rgba(200,244,0,0.03)',
        }}>
          <p className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
            {'// the 3 pillars - TLT'}
          </p>
          <div className="tlt-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-6)',
          }}>
            {[
              { letter: 'T', word: 'Trust',        blurb: 'we do what we say, on time, on scope.' },
              { letter: 'L', word: 'Locality',     blurb: 'one client per city, per industry. no exceptions.' },
              { letter: 'T', word: 'Transparency', blurb: 'you see the plan, the numbers, and the work.' },
            ].map((p, i) => (
              <div key={i} style={{
                borderLeft: '2px solid var(--color-accent)',
                paddingLeft: 'var(--space-4)',
              }}>
                <div className="text-display" style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                }}>
                  {p.letter}
                </div>
                <p className="text-mono" style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-primary)',
                  marginTop: '6px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}>
                  {p.word}
                </p>
                <p style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-dim)',
                  marginTop: '4px',
                  lineHeight: 1.5,
                }}>
                  {p.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bio block: the engineer behind your growth ──────── */}
        <div className="engineer-bio" style={{
          marginTop:    'var(--space-16)',
          display:      'grid',
          gridTemplateColumns: 'auto 1fr',
          gap:          'clamp(24px, 4vw, 48px)',
          alignItems:   'start',
          padding:      'clamp(28px, 3vw, 44px)',
          border:       '1px solid rgba(200,244,0,0.15)',
          borderRadius: 'clamp(14px, 1.4vw, 20px)',
          background:   'rgba(200,244,0,0.03)',
        }}>
          {/* Photo placeholder. Drop /public/raff.jpg to activate */}
          <div style={{
            width:  'clamp(140px, 16vw, 200px)',
            height: 'clamp(140px, 16vw, 200px)',
            borderRadius: '50%',
            border: '1px solid rgba(200,244,0,0.3)',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(200,244,0,0.08), rgba(255,255,255,0.02))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'rgba(245,242,236,0.4)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            textAlign: 'center',
            padding: '12px',
          }}>
            {/* Replace this div with <Image src="/raff.jpg" ... /> once a real photo is in /public */}
            your photo
            <br />
            here
          </div>

          <div>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              {'// the engineer behind your growth'}
            </p>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize:   'clamp(1.8rem, 3.4vw, 2.6rem)',
              lineHeight: 1.15,
              color:      'var(--color-text-primary)',
              margin:     '0 0 var(--space-6)',
            }}>
              I’m{' '}
              <em style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Raff.</em>
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   'clamp(0.98rem, 1.2vw, 1.08rem)',
              lineHeight: 1.65,
              color:      'var(--color-text-dim)',
              margin:     '0 0 var(--space-4)',
              maxWidth:   '62ch',
            }}>
              I spent years studying why small businesses leak money, and it was never
              “bad websites.” It’s missing systems: the unanswered call, the
              unasked-for review, the form nobody answers in time.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   'clamp(0.98rem, 1.2vw, 1.08rem)',
              lineHeight: 1.65,
              color:      'var(--color-text-dim)',
              margin:     '0 0 var(--space-4)',
              maxWidth:   '62ch',
            }}>
              I work exclusively with US local businesses, one per city per industry,
              and I build every system myself. Based in India, on US hours, fully in your
              corner. Ask me anything on the diagnostic call, including “why India?”
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   'clamp(0.95rem, 1.1vw, 1.02rem)',
              lineHeight: 1.65,
              color:      'var(--color-text-dim)',
              margin:     0,
              maxWidth:   '62ch',
              fontStyle:  'italic',
            }}>
              The mascot from my videos? That’s{' '}
              <span style={{ color: 'var(--color-accent)', fontStyle: 'normal', fontWeight: 600 }}>Sensei.</span>
              {' '}He yells at me when I cut corners.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .engineer-bio {
            grid-template-columns: 1fr !important;
            justify-items: start;
          }
        }
      `}</style>
    </section>
  )
}

export default PhilosophySection