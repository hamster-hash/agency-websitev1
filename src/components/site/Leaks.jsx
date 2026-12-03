'use client'
// ============================================================
// LEAKS — the original horizontal pinned scroll, rebuilt.
// Desktop: section pins and the cards slide sideways as you
// scroll down, with a progress bar and a closing line.
// Mobile / reduced motion: a normal stacked grid (no scroll hijack).
// ============================================================
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LEAKS } from '@/lib/content'
import SwipeDots from './SwipeDots'

export default function Leaks() {
  const root = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const el = root.current
    const mm = gsap.matchMedia()

    mm.add('(min-width: 961px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-horizontal')
      const track = el.querySelector('.leaks-track')
      const bar = el.querySelector('.leaks-progress i')
      const cards = el.querySelectorAll('.leak')
      const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      tl.to(track, { x: () => -distance(), ease: 'none', duration: 1 }, 0)
        .to(bar, { scaleX: 1, ease: 'none', duration: 1 }, 0)
      // Each card tilts in slightly as it travels toward the centre
      cards.forEach((card, i) => {
        tl.fromTo(card, { rotate: 2.5, y: 30 }, { rotate: 0, y: 0, ease: 'power1.out', duration: 0.35 }, i * 0.16)
      })

      ScrollTrigger.refresh()
      return () => el.classList.remove('is-horizontal')
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section leaks" id="problem" ref={root}>
      <div className="wrap leaks-layout">
        <div className="section-head leaks-head" data-reveal>
          <p className="eyebrow">The problem</p>
          <h2>Most lost jobs never show up <em className="accent">as lost.</em></h2>
          <p>You paid for the ads, the sign out front and the Google listing. The customer called. Then one of these happened.</p>
          <div className="leaks-progress" aria-hidden="true"><i /></div>
        </div>
        <div className="leaks-viewport">
          <div className="leaks-track" id="leaks-track">
            {LEAKS.map((l, i) => (
              <article className="leak" key={l.title}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
                <span className="leak-tag">Leak detected</span>
              </article>
            ))}
            <article className="leak leak-fix">
              <h3>Each of these has a fix that runs on its own.</h3>
              <p>Scroll on to see what happens when you can’t pick up.</p>
            </article>
          </div>
          <SwipeDots targetId="leaks-track" count={LEAKS.length} label="Problem" />
        </div>
      </div>
    </section>
  )
}
