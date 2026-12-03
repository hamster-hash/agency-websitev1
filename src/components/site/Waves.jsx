'use client'
// Wrapper around the original WebGL GradientWaves (components/ui).
// Adds two presets in the new brand colours and freezes the motion
// for visitors who ask for reduced motion.
import { useEffect, useState } from 'react'
import GradientWaves from '@/components/ui/GradientWaves'

const PRESETS = {
  // Soft cream sea for the light hero
  light: { horizonColor: '#FAF6EE', waveColor: '#E6D6B4', crestColor: '#B4646F', brightness: 1.0, opacity: 1.0, grain: false },
  // Deep maroon sea for the closing brand mark
  night: { horizonColor: '#1A1214', waveColor: '#6E1E2A', crestColor: '#F1E7CD', brightness: 1.0, opacity: 1.0, grain: true },
}

export default function Waves({ preset = 'light', mouse = false, speed = 0.3 }) {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const p = PRESETS[preset]
  return (
    <GradientWaves
      {...p}
      speed={still ? 0 : speed}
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
      mouseInteraction={mouse && !still}
      parallaxStrength={0.5}
      grainIntensity={0.05}
    />
  )
}
