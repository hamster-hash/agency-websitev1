'use client'
// "Built for local ___" — flips through business types so every owner
// sees their own trade. All words sit in one grid cell (so the width
// never jumps); only the first is visible without JS or with reduced motion.
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroRotator({ words }) {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const items = el.querySelectorAll('.rot-word')
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-live')
      gsap.set(items, { yPercent: 110, autoAlpha: 0 })
      gsap.set(items[0], { yPercent: 0, autoAlpha: 1 })
      const tl = gsap.timeline({ repeat: -1, delay: 1.6 })
      items.forEach((cur, i) => {
        const next = items[(i + 1) % items.length]
        tl.to(cur, { yPercent: -110, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, '+=1.4')
          .fromTo(next, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out' }, '<0.15')
      })
      return () => el.classList.remove('is-live')
    })
    return () => mm.revert()
  }, [])

  return (
    <span className="rotator" ref={root}>
      {words.map((w, i) => (
        <span className="rot-word" key={w} aria-hidden={i > 0 || undefined}>{w}</span>
      ))}
    </span>
  )
}
