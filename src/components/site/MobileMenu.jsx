'use client'
// Phone/tablet menu (below 860px). Tap the button to open a full-width
// panel; tapping a link, the backdrop or pressing Escape closes it.
// The page behind can't scroll while it's open.
import { useEffect, useState } from 'react'
import { NAV, BOOKING_URL, CONTACT } from '@/lib/content'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close if the screen grows past the mobile breakpoint (e.g. rotation)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  // Close first, then scroll once the page is unlocked, so the jump
  // always lands (iOS/iPad ignore scrolling while the body is locked).
  const goTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', href)
    }))
  }

  return (
    <>
      <button
        type="button"
        className={`menu-btn${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span />
      </button>

      <div className={`menu-backdrop${open ? ' is-open' : ''}`} onClick={close} aria-hidden="true" />
      <nav id="mobile-menu" className={`menu-panel${open ? ' is-open' : ''}`} aria-label="Mobile" aria-hidden={!open} inert={!open ? true : undefined}>
        <ul>
          {NAV.map((item, i) => (
            <li key={item.href} style={{ '--i': i }}>
              <a href={item.href} onClick={(e) => goTo(e, item.href)}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary menu-cta" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
          Book a free 30-minute call <span className="arrow" aria-hidden="true">→</span>
        </a>
        <p className="menu-contact">
          <a href={`tel:${CONTACT.phoneTel}`}>Call {CONTACT.phoneDisplay}</a>
          <a href={`sms:${CONTACT.phoneTel}`}>Text me</a>
        </p>
      </nav>
    </>
  )
}
