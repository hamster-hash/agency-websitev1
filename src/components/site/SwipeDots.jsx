'use client'
// Dots under a swipeable row (mobile only, hidden on desktop by CSS).
// Shows which card is in view; tapping a dot scrolls to that card.
import { useEffect, useState } from 'react'

export default function SwipeDots({ targetId, count, label = 'Slide' }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = document.getElementById(targetId)
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const kids = Array.from(el.children).filter((k) => k.offsetWidth > 0)
        const mid = el.scrollLeft + el.clientWidth / 2
        let best = 0, bestDist = Infinity
        kids.forEach((k, i) => {
          const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid)
          if (d < bestDist) { bestDist = d; best = i }
        })
        setActive(best)
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [targetId])

  const go = (i) => {
    const el = document.getElementById(targetId)
    const kid = el && Array.from(el.children).filter((k) => k.offsetWidth > 0)[i]
    if (!kid) return
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: kid.offsetLeft - (el.clientWidth - kid.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <div className="swipe-dots" role="group" aria-label={`${label} navigation`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          className={i === active ? 'is-active' : ''}
          aria-label={`${label} ${i + 1} of ${count}`}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => go(i)}
        />
      ))}
    </div>
  )
}
