'use client'
// ============================================================
// STORY — pinned scroll section (desktop only).
// The phone fills with messages as you scroll; the step on the
// left that matches the latest message lights up.
// Mobile / reduced motion: no pin, everything is shown at once.
// ============================================================
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STORY } from '@/lib/content'

// Which step each message belongs to (same order as STORY.messages).
const MSG_STEP = [0, 1, 2, 2, 2, 3, 3]

export default function Story() {
  const root = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const el = root.current
    const mm = gsap.matchMedia()

    mm.add('(min-width: 961px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const msgs = el.querySelectorAll('.msg')
      const steps = el.querySelectorAll('.story-step')
      const bar = el.querySelector('.story-progress i')
      const setActive = (i) => steps.forEach((s, n) => s.classList.toggle('is-active', n === i))

      el.classList.add('is-pinned')
      gsap.set(msgs, { autoAlpha: 0, y: 24, scale: 0.96 })
      setActive(0)

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out', duration: 1 },
        scrollTrigger: {
          trigger: el.querySelector('.story-grid'),
          start: 'top 100px',
          end: `+=${msgs.length * 380}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const shown = Math.min(msgs.length - 1, Math.floor(self.progress * msgs.length))
            setActive(MSG_STEP[shown])
          },
        },
      })
      tl.to(bar, { scaleX: 1, ease: 'none', duration: msgs.length * 1.4 }, 0)
      msgs.forEach((m, i) => tl.to(m, { autoAlpha: 1, y: 0, scale: 1 }, i * 1.4))

      return () => {
        el.classList.remove('is-pinned')
        steps.forEach((s) => s.classList.remove('is-active'))
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="section story" id="how" ref={root}>
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">How it works</p>
          <h2>What happens when you <em className="accent" style={{ color: 'var(--sand)' }}>can’t pick up.</em></h2>
          <p>This is the Lead Recovery System. It runs in the background on your existing number while you and your team do the work.</p>
        </div>

        <div className="story-grid">
          <ol className="story-steps" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {STORY.steps.map((s) => (
              <li className="story-step" key={s.title}>
                <p className="time">{s.time}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
            <li aria-hidden="true"><div className="story-progress"><i /></div></li>
          </ol>

          <div>
            <div className="phone" aria-label="Example text conversation">
              <div className="phone-screen">
                <div className="phone-top">
                  <b>{STORY.demoName}</b>
                  <small>Text message</small>
                </div>
                <div className="phone-msgs">
                  {STORY.messages.map((m, i) => (
                    <p key={i} className={`msg ${m.from}${m.kind ? ` ${m.kind}` : ''}`}>{m.text}</p>
                  ))}
                </div>
              </div>
            </div>
            <p className="story-demo-note">Demo. “{STORY.demoName}” is a sample business.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
