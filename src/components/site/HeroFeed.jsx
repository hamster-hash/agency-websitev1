'use client'
// Floating "phone notifications" beside the proof card. They cycle to
// show what the system does in the background. Clearly labelled as an
// example. Reduced motion: the first two show, nothing moves.
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { HERO_FEED } from '@/lib/content'

export default function HeroFeed() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const cards = gsap.utils.toArray(el.querySelectorAll('.toast'))
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-live')
      // Slots: 0 = front, 1 = behind, 2+ = hidden below
      const place = (c, slot, animate = true) => {
        const vars = slot === 0 ? { y: 0, scale: 1, autoAlpha: 1, zIndex: 3 }
          : slot === 1 ? { y: 12, scale: 0.94, autoAlpha: 0.5, zIndex: 2 }
          : { y: 24, scale: 0.88, autoAlpha: 0, zIndex: 1 }
        animate ? gsap.to(c, { ...vars, duration: 0.7, ease: 'power3.out' }) : gsap.set(c, vars)
      }
      let front = 0
      cards.forEach((c, i) => place(c, i === 0 ? 0 : i === cards.length - 1 ? 1 : 2, false))
      gsap.from(el, { autoAlpha: 0, x: -30, duration: 0.9, delay: 1.1, ease: 'power3.out' })
      const id = setInterval(() => {
        const prev = front
        front = (front + 1) % cards.length
        cards.forEach((c, i) => place(c, i === front ? 0 : i === prev ? 1 : 2))
        // little "ping" on the new one
        gsap.fromTo(cards[front].querySelector('.ico'), { scale: 0.6 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' })
      }, 2600)
      return () => { clearInterval(id); el.classList.remove('is-live') }
    })
    return () => mm.revert()
  }, [])

  return (
    <div className="hero-feed" ref={root} aria-label="Example notifications">
      <p className="feed-label"><span className="live-dot" /> Example: what runs while you work</p>
      <div className="toasts">
        {HERO_FEED.map((t) => (
          <div className="toast" key={t.title}>
            <span className="ico" aria-hidden="true">{t.icon}</span>
            <span className="txt"><b>{t.title}</b><small>{t.meta}</small></span>
          </div>
        ))}
      </div>
    </div>
  )
}
