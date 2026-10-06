'use client'
// components/sections/HeroSection.jsx
// ============================================================
// HERO SECTION
// Full-viewport dark section with:
//   1. Cursor-following spotlight (mouse glow effect)
//   2. Word-by-word headline reveal on load
//   3. Pin + scrub on scroll - SYNCED DUAL ANIMATION:
//        → Headline scales DOWN + moves UP to top-left
//        → Mascot scales UP + slides in from right to left
//
// KEY TWEAKS:
//   - Headline text     → edit HEADLINE_LINES array
//   - Mascot image      → place smile.png in /public/mascot.png
//   - Mascot start pos  → edit gsap.set x value (how far right it starts)
//   - Mascot end size   → edit tl.to scale value (how big it gets)
//   - Scroll distance   → edit 'end: +=700' in ScrollTrigger config
//   - Scrub smoothness  → edit scrub: 1.5 (higher = more floaty lag)
//   - Mascot position   → edit bottom/right in mascot wrapper styles
// ============================================================

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientWaves from '@/components/ui/GradientWaves'

gsap.registerPlugin(ScrollTrigger)

// ─── CONTENT - edit your copy here ──────────────────────────

const HEADLINE_LINES = [
  ['Your', 'business', { word: 'leaks', altFont: true }],
  ['money', 'every', 'day.'],
  ['I', 'find', 'the', 'leaks,'],
  ['seal', 'them', 'in', '5', 'days.'],
]

const SUBHEADLINE_LEAD = `Missed calls. Silent forms. A Google profile your competitors outrank.`
const SUBHEADLINE_TAIL = `I test your business like an engineer, show you exactly where the money's going, and install the system that stops it. Not an agency. Not a freelancer. An engineer who gives a damn.`

const CTA_TEXT = `→ Book a free diagnostic call`
const CTA_SUB  = `Systems from $500. Audits are free.`

// Cheeky label above the mascot
const MASCOT_LABEL = `Heyya fellas, I am Raff`

// ─────────────────────────────────────────────────────────────

const HeroSection = () => {
  const sectionRef   = useRef(null)
  const spotlightRef = useRef(null)
  const headlineRef    = useRef(null)
  const subheadlineRef = useRef(null)
  const ctaRef       = useRef(null)
  const mascotRef    = useRef(null)
  const wordRefs     = useRef([])
  const subWordRefs  = useRef([])

  // ─── 1. Cursor Spotlight Effect (rAF-throttled, no GSAP) ────
  useEffect(() => {
    const section   = sectionRef.current
    const spotlight = spotlightRef.current
    if (!section || !spotlight) return

    let x = 0, y = 0, ticking = false

    const update = () => {
      spotlight.style.setProperty('--x', `${x}px`)
      spotlight.style.setProperty('--y', `${y}px`)
      ticking = false
    }

    const onMouseMove = (e) => {
      const rect = section.getBoundingClientRect()
      x = e.clientX - rect.left
      y = e.clientY - rect.top
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    section.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => section.removeEventListener('mousemove', onMouseMove)
  }, [])

  // ─── 2. Word-by-word headline reveal on load ────────────────
  useEffect(() => {
    const words    = wordRefs.current.filter(Boolean)
    const subWords = subWordRefs.current.filter(Boolean)
    const mascot   = mascotRef.current

    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(words,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08 }
    )
    // Subheadline: same word-by-word reveal as headline, tighter stagger
    .fromTo(subWords,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.025 },
      '-=0.4'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    )
    // Mascot slides in from bottom-right on load
    .fromTo(mascot,
      { opacity: 0, x: 60, y: 30 },
      { opacity: 1, x: 0,  y: 0, duration: 1.2, ease: 'power3.out' },
      '-=0.5'
    )

    return () => tl.kill()
  }, [])

  // ─── 3. Scroll: Headline DOWN ←→ Mascot UP (synced scrub) ───
  //   Desktop only. The pin/scale dance feels cramped on phones,
  //   so we skip it under 768px and let the section scroll normally.
  useEffect(() => {
    const section  = sectionRef.current
    const headline = headlineRef.current
    const mascot   = mascotRef.current
    if (!section || !headline || !mascot) return
    if (typeof window !== 'undefined' && window.innerWidth < 768) return

    const ctx = gsap.context(() => {
      gsap.set(mascot, {
        scale:           0.65,
        x:               100,
        transformOrigin: 'bottom center',
        force3D:         true,
      })
      gsap.set(headline, { force3D: true })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start:   'top top',
          end:     '+=700',
          pin:     true,
          scrub:   0.8,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'none', force3D: true },
      })

      // Headline shrinks + drifts up-left, sub-elements fade out.
      // Every property uses explicit fromTo values so the scrub
      // reverses cleanly when the user scrolls back - no stuck
      // invisible elements this time.
      tl.fromTo(headline,
        { scale: 1,    opacity: 1   },
        { scale: 0.55, opacity: 0.6, transformOrigin: 'top left' },
        0
      )
      .fromTo(subheadlineRef.current,
        { y: 0,  opacity: 1 },
        { y: -40, opacity: 0 },
        0
      )
      .fromTo(ctaRef.current,
        { y: 0,  opacity: 1 },
        { y: -60, opacity: 0 },
        0
      )
      .to(mascot, {
        scale: 1.9,
        x:     -30,
      }, 0)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  let wordIndex = 0

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position:       'relative',
        minHeight:      '100vh',
        display:        'flex',
        flexDirection:  'column',
        justifyContent: 'center',
        padding:        'var(--space-32) var(--space-8)',
        overflow:       'hidden',
        background:     '#050510',
      }}
    >
      {/* ── Animated WebGL wave background ───────────────────── */}
      <div aria-hidden="true" style={{
        position:      'absolute',
        inset:         0,
        zIndex:        0,
        pointerEvents: 'none',
      }}>
        <GradientWaves
          horizonColor="#5227FF"
          waveColor="#FF9FFC"
          crestColor="#FFFFFF"
          speed={0.4}
          amplitude={2.5}
          waveScale={0.6}
          waveRatio={0.9}
          swell={35}
          turbulence={20}
          tilt={1.11}
          zoom={1.0}
          height={5.5}
          fogDepth={15}
          detail="medium"
          brightness={1.0}
          opacity={1.0}
          mouseInteraction={true}
          parallaxStrength={0.5}
          grain={true}
          grainIntensity={0.05}
        />
      </div>

      {/* ── Dark vignette so hero copy stays readable ────────── */}
      <div aria-hidden="true" style={{
        position:      'absolute',
        inset:         0,
        zIndex:        1,
        background:    'radial-gradient(ellipse at center, rgba(5,5,16,0.35) 0%, rgba(5,5,16,0.75) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Spotlight glow follows cursor ────────────────────── */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        style={{
          position:      'absolute',
          inset:         0,
          pointerEvents: 'none',
          background:    'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(200,244,0,0.05) 0%, transparent 70%)',
        }}
      />

      {/* ── Subtle grid overlay ───────────────────────────────── */}
      <div aria-hidden="true" style={{
        position:        'absolute',
        inset:           0,
        backgroundImage: `
          linear-gradient(var(--color-border) 1px, transparent 1px),
          linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
        `,
        backgroundSize:  '80px 80px',
        opacity:         0.3,
        pointerEvents:   'none',
        maskImage:       'radial-gradient(ellipse at center, black 30%, transparent 80%)',
      }} />

      {/* ================================================================
          MASCOT WRAPPER
          Positioned absolute at bottom-right. GSAP moves it during scroll.

          Image setup:
            1. Take your smile.png file
            2. Copy it into your /public folder
            3. Rename it to mascot.png  (or change src below)

          The image has a black background - we use mixBlendMode: 'screen'
          which makes pure black pixels invisible on a dark background.
          Result: only the drawn character shows, background disappears.

          TO REPOSITION: change bottom / right values below
          TO RESIZE:     change the width clamp values
          TO DISABLE blend mode: remove mixBlendMode and filter lines
          ================================================================ */}
      <div
        ref={mascotRef}
        className="hero-mascot"
        aria-hidden="true"
        style={{
          position:      'absolute',
          bottom:        0,
          right:         '5vw',
          width:         'clamp(140px, 26vw, 400px)',
          opacity:       1,
          pointerEvents: 'none',
          userSelect:    'none',
          zIndex:        2,
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           '10px',
        }}
      >
        {/* ── Cheeky label above mascot ─────────────────────── */}
        {/* TO CHANGE: edit MASCOT_LABEL at top of file */}
        <div style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      'clamp(0.6rem, 1.1vw, 0.8rem)',
          color:         'var(--color-accent)',
          letterSpacing: '0.04em',
          whiteSpace:    'nowrap',
          padding:       '5px 12px',
          border:        '1px solid rgba(200,244,0,0.2)',
          borderRadius:  '2px',
          background:    'rgba(200,244,0,0.04)',
          position:      'relative',
        }}>
          {MASCOT_LABEL}
          {/* Down-arrow pointing toward mascot */}
          <span aria-hidden="true" style={{
            position:     'absolute',
            bottom:       '-7px',
            left:         '50%',
            transform:    'translateX(-50%)',
            width:        0,
            height:       0,
            borderLeft:   '4px solid transparent',
            borderRight:  '4px solid transparent',
            borderTop:    '7px solid rgba(200,244,0,0.2)',
          }} />
        </div>

        {/* ── Mascot image ──────────────────────────────────────
            mixBlendMode 'screen' = black bg disappears on dark surfaces
            This is the key trick - no need to manually remove background */}
        <Image
          src="/smile.webp"
          alt="mascot"
          width={400}
          height={580}
          priority
          style={{
            width:        '100%',
            height:       'auto',
            objectFit:    'contain',
            display:      'block',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* ── Main text content ─────────────────────────────────── */}
      <div style={{
        maxWidth:  'var(--max-width)',
        margin:    '0 auto',
        width:     '100%',
        position:  'relative',
        zIndex:    3,   // ← above mascot so text stays on top
      }}>

        <p className="section-label" style={{ marginBottom: 'var(--space-8)' }}>
          {'// an agency exclusively for business owners'}
        </p>

        {/* ── Headline ──────────────────────────────────────── */}
        {/* Rendered as <h1> so it acts as the page's SEO heading. */}
        <h1
          ref={headlineRef}
          className="hero-headline"
          style={{ fontWeight: 'inherit', fontSize: 'inherit', margin: 0 }}
        >
          {HEADLINE_LINES.map((line, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                display:       'flex',
                flexWrap:      'wrap',
                columnGap:     '0.55em',
                rowGap:        '0.1em',
                lineHeight:    1.1,
                overflow:      'visible',
                paddingBottom: '0.05em',
              }}
            >
              {line.map((wordItem, wIdx) => {
                const currentIdx = wordIndex++
                const isObj = typeof wordItem === 'object'
                const word = isObj ? wordItem.word : wordItem
                const isHighlight = isObj && wordItem.highlight
                const isAltFont = isObj && wordItem.altFont
                const isLastWord = lineIdx === HEADLINE_LINES.length - 1 && wIdx === line.length - 1
                return (
                  <span
                    key={wIdx}
                    ref={el => wordRefs.current[currentIdx] = el}
                    className="text-display"
                    style={{
                      fontSize:      'clamp(2rem, 5.4vw, 4.4rem)',
                      display:       'inline-block',
                      letterSpacing: '-0.02em',
                      fontFamily:    isAltFont ? 'var(--font-mono)' : undefined,
                      fontStyle:     isAltFont ? 'italic' : undefined,
                      color:         isHighlight
                        ? 'var(--color-accent)'
                        : isLastWord
                          ? 'var(--color-accent)'
                          : 'var(--color-text-primary)',
                      textDecoration: isHighlight ? 'line-through' : 'none',
                      textDecorationColor: isHighlight ? 'var(--color-accent)' : undefined,
                    }}
                  >
                    {word}
                  </span>
                )
              })}
            </div>
          ))}
        </h1>

        {/* ── Subheadline - the emotional pairing to the headline ── */}
        <div
          ref={subheadlineRef}
          className="hero-sub"
          style={{
            marginTop:  'var(--space-6)',
            maxWidth:   '58ch',
          }}
        >
          {/* Lead - small, mono, uppercase, accent-tinted. Word-split reveal. */}
          <p style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(0.72rem, 0.95vw, 0.85rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color:         'var(--color-accent)',
            lineHeight:    1.5,
            marginBottom:  'var(--space-3)',
          }}>
            {SUBHEADLINE_LEAD.split(' ').map((w, i) => (
              <span
                key={`sh-l-${i}`}
                ref={el => (subWordRefs.current[i] = el)}
                style={{ display: 'inline-block', marginRight: '0.35em', opacity: 0 }}
              >
                {w}
              </span>
            ))}
          </p>
          {/* Tail - quiet DM Sans body copy. Word-split reveal continues. */}
          <p style={{
            fontFamily:    'var(--font-body)',
            fontSize:      'clamp(0.92rem, 1.15vw, 1.05rem)',
            fontWeight:    300,
            lineHeight:    1.65,
            letterSpacing: '0.005em',
            color:         'var(--color-text-dim)',
          }}>
            {(() => {
              const leadCount = SUBHEADLINE_LEAD.split(' ').length
              return SUBHEADLINE_TAIL.split(' ').map((w, i) => (
                <span
                  key={`sh-t-${i}`}
                  ref={el => (subWordRefs.current[leadCount + i] = el)}
                  style={{ display: 'inline-block', marginRight: '0.28em', opacity: 0 }}
                >
                  {w}
                </span>
              ))
            })()}
          </p>
        </div>


        {/* ── CTA button - in flow, below hero text ───────────── */}
        <div
          ref={ctaRef}
          style={{
            marginTop:    'var(--space-10)',
            marginBottom: 'var(--space-16)',
            display:       'flex',
            flexDirection: 'column',
            alignItems:    'flex-start',
            gap:           'var(--space-4)',
            opacity:       0,
          }}
        >
          <a href="#cta" className="btn-primary">
            {CTA_TEXT}
          </a>
          <p style={{
            margin:        0,
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(0.72rem, 0.9vw, 0.82rem)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color:         'var(--color-text-dim)',
          }}>
            {CTA_SUB}
          </p>
        </div>

        {/* ── Scroll indicator ──────────────────────────────── */}
        <div style={{
          position:      'absolute',
          bottom:        'var(--space-8)',
          left:          '50%',
          transform:     'translateX(-50%)',
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           'var(--space-2)',
          opacity:       0.4,
        }}>
          <p className="text-mono" style={{ fontSize: 'var(--text-xs)' }}>scroll</p>
          <div style={{
            width:      '1px',
            height:     '48px',
            background: 'linear-gradient(to bottom, var(--color-accent), transparent)',
            animation:  'scrollLine 1.5s ease-in-out infinite',
          }} />
        </div>
      </div>
    </section>
  )
}

export default HeroSection