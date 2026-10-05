'use client'
// components/sections/HowIHelpSection.jsx
// ============================================================
// HOW I HELP - three parallax scenes, result-only reveals.
//
// STRUCTURE:
//   Section header (once) → three stacked <PhaseScene /> blocks.
//   Each scene has:
//     • A distinctive inline SVG graphic behind the copy.
//     • A single BIG result headline (what the client experiences).
//     • Deliverables shown as redacted rows - the "how" is hidden.
//     • Duration + phase-tag meta strip.
//
// PARALLAX:
//   Each scene's SVG drifts vertically slower than the text as
//   the scene passes through the viewport (GSAP scrub 0.6).
//   No pin/scrub of the whole section - too heavy on mobile and
//   fights the WebGL sections above/below.
//
// COLOR (60-30-10):
//   60% dark section background (per-phase tint for depth)
//   30% warm off-white for text and SVG strokes
//   10% acid yellow-green accent - one hit per scene (result mark)
//
// MOBILE:
//   Grid collapses to a single column, min-height relaxes, SVG
//   shrinks and its parallax range narrows. No pinning ever.
// ============================================================

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Inline SVG scenes ──────────────────────────────────────
// Each is a self-contained composition. Stroke-based line art so
// it stays crisp at any size and reads well against dark bg.
// Accent color used ONCE per scene = the 10% highlight.

const Phase1Scene = () => (
  <svg viewBox="0 0 600 600" className="scene-graphic" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    {/* Concentric rings - the "target" of positioning */}
    {[280, 220, 160, 100, 50].map((r, i) => (
      <circle
        key={r}
        cx="300" cy="300" r={r}
        fill="none"
        stroke="rgba(240,237,230,0.14)"
        strokeWidth={i === 2 ? 1.4 : 1}
        strokeDasharray={i === 4 ? '3 4' : undefined}
      />
    ))}
    {/* Crosshair */}
    <line x1="0"   y1="300" x2="600" y2="300" stroke="rgba(240,237,230,0.10)" strokeWidth="1" strokeDasharray="2 6" />
    <line x1="300" y1="0"   x2="300" y2="600" stroke="rgba(240,237,230,0.10)" strokeWidth="1" strokeDasharray="2 6" />
    {/* Cardinal ticks */}
    {[[300, 15], [300, 585], [15, 300], [585, 300]].map(([x, y], i) => (
      <line key={i} x1={x} y1={y} x2={x === 300 ? 300 : (x < 300 ? x + 12 : x - 12)}
            y2={y === 300 ? 300 : (y < 300 ? y + 12 : y - 12)}
            stroke="rgba(240,237,230,0.28)" strokeWidth="1.5" />
    ))}
    {/* Center dot - the accent */}
    <circle cx="300" cy="300" r="6" fill="var(--color-accent)" />
    <circle cx="300" cy="300" r="14" fill="none" stroke="var(--color-accent)" strokeWidth="1" opacity="0.55" />
    {/* Label ghost */}
    <text x="316" y="296" fill="rgba(240,237,230,0.5)" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
      TRUE NORTH
    </text>
  </svg>
)

const Phase2Scene = () => {
  const nodes = [
    { x: 120, y: 160 }, { x: 300, y: 100 }, { x: 480, y: 180 },
    { x: 180, y: 340 }, { x: 380, y: 320 }, { x: 300, y: 480 },
  ]
  const links = [
    [0,1],[1,2],[0,3],[2,4],[3,4],[3,5],[4,5],[1,4]
  ]
  return (
    <svg viewBox="0 0 600 600" className="scene-graphic" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {/* Grid dots */}
      {Array.from({ length: 12 }).map((_, r) =>
        Array.from({ length: 12 }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={40 + c * 48} cy={40 + r * 48} r="1"
            fill="rgba(240,237,230,0.10)"
          />
        ))
      )}
      {/* Flow lines */}
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="rgba(240,237,230,0.28)"
          strokeWidth="1"
        />
      ))}
      {/* Node circles */}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="14" fill="rgba(10,10,10,0.9)" stroke="rgba(240,237,230,0.4)" strokeWidth="1" />
          <circle cx={n.x} cy={n.y} r="4"  fill="rgba(240,237,230,0.5)" />
        </g>
      ))}
      {/* Accent node - the engine's heart */}
      <circle cx={nodes[4].x} cy={nodes[4].y} r="22" fill="none" stroke="var(--color-accent)" strokeWidth="1.4" />
      <circle cx={nodes[4].x} cy={nodes[4].y} r="6"  fill="var(--color-accent)" />
      <text x={nodes[4].x + 32} y={nodes[4].y + 4} fill="rgba(240,237,230,0.5)" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
        CORE
      </text>
    </svg>
  )
}

const Phase3Scene = () => (
  <svg viewBox="0 0 600 600" className="scene-graphic" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    {/* Radiating arcs from a base emitter */}
    {[80, 140, 210, 290, 380].map((r, i) => (
      <path
        key={r}
        d={`M ${300 - r} 460 A ${r} ${r} 0 0 1 ${300 + r} 460`}
        fill="none"
        stroke="rgba(240,237,230,0.14)"
        strokeWidth={i === 1 ? 1.4 : 1}
        strokeDasharray={i === 3 ? '4 6' : undefined}
      />
    ))}
    {/* Ground line */}
    <line x1="40" y1="460" x2="560" y2="460" stroke="rgba(240,237,230,0.18)" strokeWidth="1" />
    {/* Emitter tower */}
    <polygon points="290,460 310,460 306,320 294,320" fill="rgba(240,237,230,0.16)" />
    <line x1="300" y1="320" x2="300" y2="260" stroke="rgba(240,237,230,0.35)" strokeWidth="1.5" />
    {/* Signal bars ascending */}
    {[
      { x: 460, h: 40 }, { x: 480, h: 58 }, { x: 500, h: 78 }, { x: 520, h: 100 },
    ].map((b, i) => (
      <rect
        key={i}
        x={b.x} y={460 - b.h} width="8" height={b.h}
        fill={i === 3 ? 'var(--color-accent)' : 'rgba(240,237,230,0.28)'}
        opacity={i === 3 ? 1 : 0.9}
      />
    ))}
    {/* Accent burst at emitter top */}
    <circle cx="300" cy="260" r="8" fill="var(--color-accent)" />
    <circle cx="300" cy="260" r="18" fill="none" stroke="var(--color-accent)" strokeWidth="1" opacity="0.6" />
    <text x="316" y="256" fill="rgba(240,237,230,0.5)" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
      BROADCAST
    </text>
  </svg>
)

// ─── Phase content — result-first, service-hidden ───────────

const PHASES = [
  {
    number: '01',
    label:  'Phase One',
    tag:    'The Brain',
    duration: '5 days',
    result: 'Strangers start calling you the expert.',
    subresult: 'A positioning, brand, and one-page website that makes the first impression sell for you.',
    hiddenCount: 5,
    tint: '#0D1220',
    Scene: Phase1Scene,
  },
  {
    number: '02',
    label:  'Phase Two',
    tag:    'The Body',
    duration: '10 days',
    result: 'Your calendar fills itself. You stop touching it.',
    subresult: 'The automations and CRM that turn every inbound signal into a booked, paid, followed-up customer.',
    hiddenCount: 6,
    tint: '#141018',
    Scene: Phase2Scene,
  },
  {
    number: '03',
    label:  'Phase Three',
    tag:    'The Fuel',
    duration: '7 days',
    result: 'Content compounds. Leads arrive while you sleep.',
    subresult: 'The visibility layer built on top of your clean foundation, run by you or your team after we hand it off.',
    hiddenCount: 5,
    tint: '#0F1418',
    Scene: Phase3Scene,
  },
]

// ─── One phase scene (background + graphic + copy) ──────────

const PhaseScene = ({ phase, index }) => {
  const sceneRef = useRef(null)
  const graphicRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    const graphic = graphicRef.current
    if (!scene || !graphic) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Subtle vertical parallax on the SVG only. Range shrinks on mobile.
      const isMobile = window.innerWidth < 768
      const range = isMobile ? 8 : 18   // yPercent
      gsap.to(graphic, {
        yPercent: -range,
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start:  'top bottom',
          end:    'bottom top',
          scrub:  0.6,
        },
      })

      // Copy fade+lift on entry
      const copy = scene.querySelectorAll('.reveal')
      gsap.fromTo(copy,
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: scene, start: 'top 78%' },
        }
      )
    }, sceneRef)

    return () => ctx.revert()
  }, [])

  const { Scene } = phase

  return (
    <div
      ref={sceneRef}
      className="phase-scene"
      style={{
        position: 'relative',
        minHeight: 'clamp(560px, 90vh, 820px)',
        display: 'flex',
        alignItems: 'center',
        padding: 'var(--space-24) 0',
        background: `linear-gradient(180deg, ${phase.tint} 0%, transparent 100%)`,
        overflow: 'hidden',
        borderTop: index === 0 ? '1px solid var(--color-border)' : 'none',
      }}
    >
      {/* ── SVG scene (parallax) ─────────────────────────────── */}
      <div
        ref={graphicRef}
        aria-hidden="true"
        className="phase-scene-graphic-wrap"
        style={{
          position: 'absolute',
          top: 0, right: 0,
          width: 'clamp(320px, 55vw, 720px)',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.85,
          maskImage: 'radial-gradient(circle at 60% 50%, black 40%, transparent 90%)',
        }}
      >
        <Scene />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 640px)',
          gap: 'var(--space-6)',
        }}>
          {/* Meta row */}
          <div className="reveal" style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 'var(--space-4)',
            flexWrap: 'wrap',
          }}>
            <span aria-hidden="true" style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-6xl)',
              fontWeight: 900,
              color: 'var(--color-text-ghost)',
              lineHeight: 0.9,
              marginRight: 'var(--space-2)',
            }}>
              {phase.number}
            </span>
            <p className="section-label" style={{ margin: 0 }}>
              {`// ${phase.label.toLowerCase()}`}
            </p>
            <span style={{
              display: 'inline-block',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-accent)',
              border: '1px solid rgba(200,244,0,0.28)',
              borderRadius: '2px',
              padding: '2px 10px',
              letterSpacing: '0.06em',
            }}>
              {phase.tag}
            </span>
          </div>

          {/* Result headline - the ONE thing they should read */}
          <h3 className="reveal text-display" style={{
            fontSize: 'clamp(1.9rem, 4.5vw, 3.6rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.015em',
            marginTop: 'var(--space-4)',
          }}>
            {phase.result}
          </h3>

          {/* Sub-result — one sentence of context */}
          <p className="reveal" style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
            color: 'var(--color-text-dim)',
            lineHeight: 1.65,
            maxWidth: '52ch',
            marginTop: 'var(--space-2)',
          }}>
            {phase.subresult}
          </p>

          {/* Hidden deliverables — the "secret" */}
          <div className="reveal" style={{
            marginTop: 'var(--space-8)',
            padding: 'var(--space-6)',
            border: '1px solid var(--color-border)',
            background: 'rgba(10,10,10,0.5)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            borderRadius: '2px',
            maxWidth: '520px',
          }}>
            <p className="text-mono" style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-dim)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 'var(--space-4)',
            }}>
              // system installed · <span style={{ color: 'var(--color-accent)' }}>[encrypted]</span>
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {Array.from({ length: phase.hiddenCount }).map((_, i) => {
                const width = 60 + ((i * 7) % 28)
                return (
                  <li key={i} className="text-mono" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-3)',
                    fontSize: 'var(--text-sm)',
                    color: 'rgba(240,237,230,0.4)',
                  }}>
                    <span aria-hidden="true" style={{
                      display: 'inline-block',
                      width: 12,
                      textAlign: 'center',
                      color: 'var(--color-accent)',
                      opacity: 0.75,
                    }}>
                      ✓
                    </span>
                    <span aria-hidden="true" style={{
                      display: 'inline-block',
                      height: '0.85em',
                      width: `${width}%`,
                      background: 'repeating-linear-gradient(90deg, rgba(240,237,230,0.25) 0 6px, transparent 6px 10px)',
                      filter: 'blur(1.2px)',
                    }} />
                    <span style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.1em', opacity: 0.6 }}>
                      [locked]
                    </span>
                  </li>
                )
              })}
            </ul>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-dim)',
              marginTop: 'var(--space-4)',
              fontStyle: 'italic',
            }}>
              The how is our craft. Only clients see it.
            </p>
          </div>

          {/* Duration strip */}
          <div className="reveal" style={{
            marginTop: 'var(--space-6)',
            display: 'flex',
            gap: 'var(--space-3)',
            alignItems: 'baseline',
          }}>
            <span className="text-mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-dim)', letterSpacing: '0.12em' }}>
              DELIVERY
            </span>
            <span className="text-mono" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>
              {phase.duration}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Section shell ──────────────────────────────────────────

const HowIHelpSection = () => {
  return (
    <section id="how" style={{
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--color-bg)',
      borderTop: '1px solid var(--color-border)',
      paddingTop: 'var(--space-24)',
    }}>
      <div className="container">
        <div style={{ marginBottom: 'var(--space-16)', maxWidth: '680px' }}>
          <p className="section-label" style={{ marginBottom: 'var(--space-6)' }}>
            {'// how i help'}
          </p>
          <h2 className="text-display" style={{
            fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
            lineHeight: 1.05,
          }}>
            Three phases.{' '}
            <em className="text-display-italic" style={{ color: 'var(--color-accent)' }}>
              One complete
            </em>{' '}
            transformation.
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-text-dim)',
            marginTop: 'var(--space-6)',
            fontSize: 'var(--text-lg)',
            lineHeight: 1.65,
            maxWidth: '58ch',
          }}>
            You&apos;ll see what changes for you. The how stays with us.
            Every phase installs a system. Every system is shaped to your specific operation, not a template.
          </p>
        </div>
      </div>

      {PHASES.map((phase, idx) => (
        <PhaseScene key={idx} phase={phase} index={idx} />
      ))}
    </section>
  )
}

export default HowIHelpSection
