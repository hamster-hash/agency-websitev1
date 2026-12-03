'use client'
// components/sections/HeroSection.jsx
// ============================================================
// HERO SECTION (centered layout + jars visual)
//
// Layout:
//   1. Eyebrow + headline + subheadline + CTA (all centered)
//   2. Below CTA: three glass jars that fill with coins sequentially
//      (missed calls → reviews → AI visibility), lime pulse on finish,
//      then reset and loop.
//
// All animations are GSAP (Framer Motion / motion is forbidden per CLAUDE.md).
//
// KEY TWEAKS:
//   - Headline text   → HEADLINE_LINES
//   - Jar labels      → JARS array (label, target number, suffix, fill %)
//   - Jar loop speed  → JAR_HOLD / JAR_FILL_DURATION
// ============================================================

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientWaves from '@/components/ui/GradientWaves'

gsap.registerPlugin(ScrollTrigger)

// ─── CONTENT ────────────────────────────────────────────────

const HEADLINE_LINES = [
  ['Your', 'business', { word: 'leaks', altFont: true }],
  ['money', 'every', 'day.'],
  ['I', 'find', 'the', 'leaks,'],
  ['seal', 'them', 'in', '5', 'days.'],
]

const SUBHEADLINE_LEAD = `Missed calls. Silent forms. A Google profile your competitors outrank.`
const SUBHEADLINE_TAIL = `I test your business like an engineer, show you exactly where the money's going, and install the system that stops it.`

const CTA_TEXT = `Book a free diagnostic call`
const CTA_SUB  = `Systems from $500. Audits are free.`

// ─── Rolling counter + sparkline ────────────────────────────
// A running "revenue recovered" ticker. Each milestone is a real
// event in a client's first 30 days with Reach. The number rolls up
// smoothly, a sparkline draws beneath, and a tiny flag pops at each
// milestone so the viewer sees WHY the number moved.
const SPARK = {
  viewBox: '0 0 700 140',
  // chart interior
  xStart: 60,
  xEnd:   640,
  yBase:  110,   // $0 line
  yTop:   30,    // $7K line
}

// Each milestone: when it happens, how much new revenue, and what caused it.
// `x` is horizontal position in viewBox units; `y` is vertical position.
const MILESTONES = [
  { x:  60, y: 110, value:    0, event: 'Day 1 with Reach',      day: 'DAY 1'  },
  { x: 170, y:  96, value:  847, event: '+3 missed calls recovered', day: 'DAY 5'  },
  { x: 280, y:  80, value: 1923, event: '+2 bookings via text-back', day: 'DAY 10' },
  { x: 400, y:  60, value: 3410, event: '+5 Google reviews live',    day: 'DAY 17' },
  { x: 510, y:  42, value: 4985, event: '+1 lead from AI visibility',day: 'DAY 23' },
  { x: 640, y:  28, value: 7240, event: '+8 leads this week',        day: 'DAY 30' },
]

// Smooth quadratic path through all milestones.
const SPARK_PATH = (() => {
  let d = `M ${MILESTONES[0].x} ${MILESTONES[0].y}`
  for (let i = 1; i < MILESTONES.length; i++) {
    const prev = MILESTONES[i - 1]
    const cur  = MILESTONES[i]
    const cx   = (prev.x + cur.x) / 2
    d += ` Q ${cx} ${prev.y}, ${cx} ${(prev.y + cur.y) / 2} T ${cur.x} ${cur.y}`
  }
  return d
})()

const COUNT_DURATION   = 1.0   // seconds per milestone roll
const TOOLTIP_HOLD     = 1.2   // seconds tooltip stays visible
const GAP_BETWEEN      = 0.25  // beat between milestones
const SPARK_HOLD       = 3.5   // hold finished state before reset

// ─────────────────────────────────────────────────────────────

const HeroSection = () => {
  const sectionRef    = useRef(null)
  const spotlightRef  = useRef(null)
  const headlineRef   = useRef(null)
  const subheadRef    = useRef(null)
  const ctaRef        = useRef(null)
  const chartRef      = useRef(null)
  const wordRefs      = useRef([])
  const subWordRefs   = useRef([])

  // Counter + sparkline refs
  const counterRef   = useRef(null)
  const tooltipRef   = useRef(null)
  const tooltipTxtRef = useRef(null)
  const sparkPathRef = useRef(null)
  const sparkAreaRef = useRef(null)
  const sparkDotRefs = useRef([])     // one per milestone
  const dayLabelRefs = useRef([])     // DAY 1 / DAY 30 etc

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
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    section.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => section.removeEventListener('mousemove', onMouseMove)
  }, [])

  // ─── 2. Word-by-word headline + subhead + CTA reveal ────────
  useEffect(() => {
    const words    = wordRefs.current.filter(Boolean)
    const subWords = subWordRefs.current.filter(Boolean)

    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(words,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06 }
    )
    .fromTo(subWords,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.02 },
      '-=0.4'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.25'
    )
    .fromTo(chartRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )

    return () => tl.kill()
  }, [])

  // ─── 3. Rolling counter + sparkline + tooltips, on loop ─────
  useEffect(() => {
    const counter   = counterRef.current
    const tooltip   = tooltipRef.current
    const tooltipTx = tooltipTxtRef.current
    const sparkPath = sparkPathRef.current
    const sparkArea = sparkAreaRef.current
    const dots      = sparkDotRefs.current.filter(Boolean)
    const days      = dayLabelRefs.current.filter(Boolean)
    if (!counter || !sparkPath) return

    const totalLen = sparkPath.getTotalLength()

    // Pre-compute: cumulative length at each milestone (approximation —
    // the Q/T path visits milestones in order, so dash-length between
    // milestones is roughly linear with path length / segment count).
    const segLen = totalLen / (MILESTONES.length - 1)

    const ctx = gsap.context(() => {
      const resetState = () => {
        counter.textContent = '$0'
        gsap.set(sparkPath, { strokeDasharray: totalLen, strokeDashoffset: totalLen })
        gsap.set(sparkArea, { opacity: 0 })
        gsap.set(tooltip,   { opacity: 0, y: 8 })
        if (tooltipTx) tooltipTx.textContent = ''
        dots.forEach(d => gsap.set(d, { opacity: 0, scale: 0, transformOrigin: 'center' }))
        days.forEach(d => gsap.set(d, { opacity: 0.35 }))
      }

      resetState()

      const buildLoop = () => {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.delayedCall(SPARK_HOLD, () => {
              resetState()
              buildLoop()
            })
          },
        })

        // Fade in the "fill" under the line as the path progresses.
        tl.to(sparkArea, { opacity: 0.25, duration: 0.6 }, 0)

        // First dot (Day 1) pops immediately at $0.
        tl.to(dots[0], {
          opacity: 1, scale: 1,
          duration: 0.3, ease: 'back.out(2.5)',
        }, 0.1)

        // Walk through milestones 1..N
        for (let i = 1; i < MILESTONES.length; i++) {
          const prev = MILESTONES[i - 1]
          const cur  = MILESTONES[i]
          const atTime = tl.duration() + GAP_BETWEEN

          // Count the number up
          const proxy = { v: prev.value }
          tl.to(proxy, {
            v: cur.value,
            duration: COUNT_DURATION,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = '$' + Math.round(proxy.v).toLocaleString()
            },
          }, atTime)

          // Draw the sparkline forward one segment
          tl.to(sparkPath, {
            strokeDashoffset: totalLen - segLen * i,
            duration: COUNT_DURATION,
            ease: 'power2.out',
          }, atTime)

          // Milestone dot pops at the end of this segment
          tl.to(dots[i], {
            opacity: 1, scale: 1,
            duration: 0.3, ease: 'back.out(2.5)',
          }, atTime + COUNT_DURATION - 0.1)

          // Highlight the day label beneath that dot
          if (days[i]) {
            tl.to(days[i], { opacity: 1, duration: 0.3 }, atTime + COUNT_DURATION - 0.1)
          }

          // Tooltip: snap to this milestone's x, pop in, hold, fade out
          tl.call(() => {
            if (tooltipTx) tooltipTx.textContent = cur.event
            // Position tooltip over the current milestone (in viewBox units).
            // The parent SVG scales to its container, so we convert using the
            // SVG's current rendered width.
            const svg = sparkPath.ownerSVGElement
            if (svg && tooltip) {
              const rect = svg.getBoundingClientRect()
              const scale = rect.width / 700
              tooltip.style.left = `${cur.x * scale}px`
              tooltip.style.top  = `${(cur.y - 24) * scale}px`
            }
          }, [], atTime + COUNT_DURATION - 0.05)

          tl.to(tooltip, {
            opacity: 1, y: 0,
            duration: 0.3, ease: 'back.out(2)',
          }, atTime + COUNT_DURATION - 0.05)

          tl.to(tooltip, {
            opacity: 0, y: -6,
            duration: 0.3, ease: 'power2.in',
          }, atTime + COUNT_DURATION - 0.05 + TOOLTIP_HOLD)
        }
      }

      buildLoop()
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
        padding:        'var(--space-24) var(--space-8) var(--space-16)',
        overflow:       'hidden',
        background:     '#050510',
      }}
    >
      {/* ── Animated WebGL wave background ───────────────────── */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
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
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at center, rgba(5,5,16,0.35) 0%, rgba(5,5,16,0.8) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Spotlight glow follows cursor ────────────────────── */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
          background: 'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(200,244,0,0.05) 0%, transparent 70%)',
        }}
      />

      {/* ── Subtle grid overlay ───────────────────────────────── */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: `
          linear-gradient(var(--color-border) 1px, transparent 1px),
          linear-gradient(90deg, var(--color-border) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        opacity: 0.3,
        pointerEvents: 'none',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
      }} />

      {/* ── Small mascot in the corner (decorative) ──────────── */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          bottom:        0,
          right:         'clamp(12px, 3vw, 48px)',
          width:         'clamp(90px, 12vw, 160px)',
          pointerEvents: 'none',
          userSelect:    'none',
          zIndex:        2,
          opacity:       0.9,
        }}
      >
        <Image
          src="/smile.webp"
          alt=""
          width={400}
          height={580}
          priority
          style={{
            width: '100%', height: 'auto',
            objectFit: 'contain', display: 'block',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* ================================================================
          MAIN CONTENT — centered column
          ================================================================ */}
      <div style={{
        maxWidth: '960px',
        width:    '100%',
        margin:   '0 auto',
        position: 'relative',
        zIndex:   3,
        display:  'flex',
        flexDirection: 'column',
        alignItems:    'center',
        textAlign:     'center',
      }}>

        <p className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
          {'// an agency exclusively for business owners'}
        </p>

        {/* ── Headline ──────────────────────────────────────── */}
        <h1
          ref={headlineRef}
          className="hero-headline"
          style={{ fontWeight: 'inherit', fontSize: 'inherit', margin: 0 }}
        >
          {HEADLINE_LINES.map((line, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                display:        'flex',
                flexWrap:       'wrap',
                justifyContent: 'center',
                columnGap:      '0.55em',
                rowGap:         '0.1em',
                lineHeight:     1.1,
                paddingBottom:  '0.05em',
              }}
            >
              {line.map((wordItem, wIdx) => {
                const currentIdx = wordIndex++
                const isObj = typeof wordItem === 'object'
                const word = isObj ? wordItem.word : wordItem
                const isAltFont = isObj && wordItem.altFont
                const isLastWord = lineIdx === HEADLINE_LINES.length - 1 && wIdx === line.length - 1
                return (
                  <span
                    key={wIdx}
                    ref={el => wordRefs.current[currentIdx] = el}
                    className="text-display"
                    style={{
                      fontSize:      'clamp(2rem, 5.2vw, 4.2rem)',
                      display:       'inline-block',
                      letterSpacing: '-0.02em',
                      fontFamily:    isAltFont ? 'var(--font-mono)' : undefined,
                      fontStyle:     isAltFont ? 'italic' : undefined,
                      color:         isLastWord ? 'var(--color-accent)' : 'var(--color-text-primary)',
                    }}
                  >
                    {word}
                  </span>
                )
              })}
            </div>
          ))}
        </h1>

        {/* ── Subheadline ───────────────────────────────────── */}
        <div
          ref={subheadRef}
          style={{
            marginTop:  'var(--space-6)',
            maxWidth:   '60ch',
          }}
        >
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
          <p style={{
            fontFamily:    'var(--font-body)',
            fontSize:      'clamp(0.95rem, 1.15vw, 1.08rem)',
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

        {/* ── CTA block ─────────────────────────────────────── */}
        <div
          ref={ctaRef}
          style={{
            marginTop:     'var(--space-10)',
            display:       'flex',
            flexDirection: 'column',
            alignItems:    'center',
            gap:           'var(--space-3)',
            opacity:       0,
          }}
        >
          <a href="#cta" className="btn-primary" style={{ fontSize: 'var(--text-base)' }}>
            {CTA_TEXT}
            <span aria-hidden="true" style={{ marginLeft: '10px' }}>→</span>
          </a>
          <p style={{
            margin:        0,
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(0.7rem, 0.85vw, 0.78rem)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color:         'var(--color-text-dim)',
          }}>
            {CTA_SUB}
          </p>
        </div>

        {/* ── Rolling counter + sparkline ───────────────────── */}
        <div
          ref={chartRef}
          className="curve-wrap"
          style={{
            marginTop: 'var(--space-16)',
            width:     '100%',
            maxWidth:  '760px',
            opacity:   0,
            position:  'relative',
          }}
        >
          {/* ── Running total counter + eyebrow ───────────── */}
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <p className="text-mono" style={{
              fontSize:     'clamp(0.68rem, 0.85vw, 0.78rem)',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color:         'var(--color-text-dim)',
              marginBottom:  'var(--space-3)',
            }}>
              Revenue recovered · first 30 days
            </p>
            <div
              ref={counterRef}
              className="text-mono"
              style={{
                fontFamily:         'var(--font-mono)',
                fontSize:           'clamp(2.6rem, 7vw, 5.4rem)',
                fontWeight:         700,
                color:              'var(--color-accent)',
                letterSpacing:      '-0.03em',
                lineHeight:         1,
                fontVariantNumeric: 'tabular-nums',
                textShadow:         '0 0 24px rgba(200,244,0,0.35)',
              }}
            >
              $0
            </div>
          </div>

          {/* ── Sparkline SVG ─────────────────────────────── */}
          <svg
            viewBox={SPARK.viewBox}
            width="100%"
            style={{ display: 'block', overflow: 'visible' }}
            aria-label="Revenue recovered over 30 days — rolling counter and sparkline"
          >
            <defs>
              <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="rgba(200,244,0,0.4)" />
                <stop offset="100%" stopColor="rgba(200,244,0,0)" />
              </linearGradient>
              <filter id="lime-glow-spark" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <clipPath id="spark-clip">
                <rect x="0" y="0" width="700" height="140" />
              </clipPath>
            </defs>

            {/* X-axis baseline */}
            <line x1={SPARK.xStart} x2={SPARK.xEnd} y1="118" y2="118"
              stroke="rgba(240,237,230,0.15)" strokeWidth="1" />

            {/* Area under the sparkline (fills in subtly as the line draws) */}
            <path
              ref={sparkAreaRef}
              d={`${SPARK_PATH} L ${SPARK.xEnd} 118 L ${SPARK.xStart} 118 Z`}
              fill="url(#spark-grad)"
              style={{ opacity: 0 }}
            />

            {/* The sparkline itself */}
            <path
              ref={sparkPathRef}
              d={SPARK_PATH}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#lime-glow-spark)"
            />

            {/* Milestone dots */}
            {MILESTONES.map((m, i) => (
              <g key={i}>
                <circle
                  ref={el => sparkDotRefs.current[i] = el}
                  cx={m.x} cy={m.y} r={i === MILESTONES.length - 1 ? 7 : 5}
                  fill="var(--color-accent)"
                  stroke="rgba(5,5,16,1)"
                  strokeWidth="2.5"
                  filter="url(#lime-glow-spark)"
                  style={{ opacity: 0 }}
                />
              </g>
            ))}

            {/* Day labels along the x-axis */}
            {MILESTONES.map((m, i) => (
              <text
                key={i}
                ref={el => dayLabelRefs.current[i] = el}
                x={m.x} y="134" textAnchor="middle"
                fontFamily="var(--font-mono)" fontSize="9"
                fill="rgba(240,237,230,0.5)"
                letterSpacing="1.5"
                fontWeight="600"
              >
                {m.day}
              </text>
            ))}
          </svg>

          {/* ── Tooltip (HTML, positioned over the SVG) ───── */}
          <div
            ref={tooltipRef}
            style={{
              position:      'absolute',
              transform:     'translateX(-50%)',
              padding:       '6px 12px',
              background:    'rgba(10,10,20,0.95)',
              border:        '1px solid var(--color-accent)',
              borderRadius:  '4px',
              fontFamily:    'var(--font-mono)',
              fontSize:      'clamp(0.65rem, 0.85vw, 0.78rem)',
              letterSpacing: '0.04em',
              color:         'var(--color-accent)',
              whiteSpace:    'nowrap',
              pointerEvents: 'none',
              zIndex:        4,
              opacity:       0,
              boxShadow:     '0 4px 14px rgba(200,244,0,0.2)',
            }}
          >
            <span ref={tooltipTxtRef}></span>
            {/* little pointer */}
            <span style={{
              position: 'absolute',
              bottom:   '-5px',
              left:     '50%',
              transform:'translateX(-50%) rotate(45deg)',
              width:    '8px',
              height:   '8px',
              background:'rgba(10,10,20,0.95)',
              borderRight: '1px solid var(--color-accent)',
              borderBottom:'1px solid var(--color-accent)',
            }} />
          </div>

          {/* ── Guarantee line ─────────────────────────────── */}
          <div style={{
            marginTop:      'var(--space-6)',
            paddingTop:     'var(--space-4)',
            borderTop:      '1px solid rgba(200,244,0,0.2)',
            textAlign:      'center',
          }}>
            <p className="text-mono" style={{
              fontSize:      'clamp(0.78rem, 1.05vw, 0.95rem)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color:         'var(--color-text-primary)',
              fontWeight:    600,
              lineHeight:    1.5,
            }}>
              3 leads in 30 days <span style={{ color: 'var(--color-text-dim)', fontWeight: 400 }}>or</span>{' '}
              <span style={{ color: 'var(--color-accent)' }}>month 2 free.</span>
            </p>
          </div>
        </div>

        {/* ── Scroll indicator ──────────────────────────────── */}
        <div style={{
          marginTop:     'var(--space-12)',
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           'var(--space-2)',
          opacity:       0.45,
        }}>
          <p className="text-mono" style={{ fontSize: 'var(--text-xs)' }}>scroll</p>
          <div style={{
            width:      '1px',
            height:     '42px',
            background: 'linear-gradient(to bottom, var(--color-accent), transparent)',
            animation:  'scrollLine 1.5s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .curve-wrap text { font-size: 9px !important; }
        }
      `}</style>
    </section>
  )
}

export default HeroSection
