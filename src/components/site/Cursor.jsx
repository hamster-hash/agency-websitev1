'use client'
// Custom cursor (dot + trailing ring) from the original site,
// recoloured. Only on devices with a real mouse, never for
// reduced-motion users. Ring grows over anything clickable and
// over cards; shows a label when an element has data-cursor="...".
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const EXPAND = 'a, button, summary, [data-cursor], .offer, .case, .leak'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (ok) setOn(true)
  }, [])

  useEffect(() => {
    if (!on) return
    document.documentElement.classList.add('has-cursor')
    const xDot = gsap.quickSetter(dot.current, 'x', 'px')
    const yDot = gsap.quickSetter(dot.current, 'y', 'px')
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.35, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.35, ease: 'power3.out' })

    const move = (e) => { document.documentElement.classList.add('cursor-live'); xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY) }
    const over = (e) => {
      const t = e.target.closest(EXPAND)
      if (!t) return
      ring.current.classList.add('is-hovering')
      const text = t.getAttribute('data-cursor')
      if (text) { label.current.textContent = text; ring.current.classList.add('has-label') }
    }
    const out = (e) => {
      const t = e.target.closest(EXPAND)
      if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return
      ring.current.classList.remove('is-hovering', 'has-label')
    }
    const down = () => ring.current.classList.add('is-down')
    const up = () => ring.current.classList.remove('is-down')

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerout', out)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor', 'cursor-live')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerout', out)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [on])

  if (!on) return null
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span ref={label} /></div>
    </>
  )
}
