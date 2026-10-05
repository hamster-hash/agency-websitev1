'use client'
// components/sections/BrandMarkSection.jsx
// ============================================================
// The closing brand mark. Sits at the very bottom of the page.
// GradientWaves fills the section as an animated background,
// giant "re:ACH" extruded via DepthText sits centered on top.
// Small tagline under it for context. Nothing else.
// ============================================================

import GradientWaves from '@/components/ui/GradientWaves'
import DepthText from '@/components/ui/DepthText'

const BrandMarkSection = () => {
  return (
    <section
      aria-label="Re:ACH"
      style={{
        position:   'relative',
        width:      '100%',
        minHeight:  'clamp(420px, 70vh, 720px)',
        overflow:   'hidden',
        background: '#050510',
        borderTop:  '1px solid var(--color-border)',
      }}
    >
      {/* ── WebGL animated background ──────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset:    0,
          zIndex:   0,
        }}
      >
        <GradientWaves
          horizonColor="#0A0A0A"
          waveColor="#5227FF"
          crestColor="#C8F400"
          speed={0.35}
          amplitude={2.4}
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
          mouseInteraction
          parallaxStrength={0.5}
          grain
          grainIntensity={0.05}
        />
      </div>

      {/* ── Vignette so text stays readable against the waves ── */}
      <div
        aria-hidden="true"
        style={{
          position:   'absolute',
          inset:      0,
          zIndex:     1,
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,5,16,0.55) 90%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Foreground brand mark + tagline ────────────────── */}
      <div
        style={{
          position:       'relative',
          zIndex:         2,
          minHeight:      'clamp(420px, 70vh, 720px)',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          padding:        'var(--space-16) var(--space-8)',
          textAlign:      'center',
        }}
      >
        <DepthText
          text="re:ACH"
          layers={34}
          depth={2.4}
          faceColor="#F0EDE6"
          depthColor="#5227FF"
          tilt={7.5}
          pointerTracking
          smoothing={0.14}
          perspective={900}
          autoOrbit
          orbitSpeed={0.35}
          fontSize="clamp(4rem, 18vw, 14rem)"
          fontWeight={900}
          shadow
        />

        <p
          className="text-mono"
          style={{
            marginTop:     'var(--space-8)',
            fontSize:      'var(--text-xs)',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color:         'rgba(240, 237, 230, 0.72)',
          }}
        >
          // an agency exclusively for business owners
        </p>

        {/* ── Contact line: SF + phone, small and bright ────── */}
        <p
          className="text-mono"
          style={{
            marginTop:     'var(--space-4)',
            fontSize:      'var(--text-sm)',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color:         'rgba(240, 237, 230, 0.92)',
          }}
        >
          San Francisco{'  ·  '}
          <a
            href="tel:+14158136447"
            style={{
              color:               '#C8F400',
              textDecoration:      'underline',
              textUnderlineOffset: '4px',
              textDecorationColor: 'rgba(200,244,0,0.4)',
            }}
          >
            +1 (415) 813-6447
          </a>
        </p>
      </div>
    </section>
  )
}

export default BrandMarkSection
