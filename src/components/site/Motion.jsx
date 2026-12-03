'use client'
// ============================================================
// MOTION — every page-wide GSAP effect in one place.
//   - hero intro (headline lines rise, card settles)
//   - [data-reveal]  fade up as they enter the viewport
//   - [data-count]   numbers count up once when visible
//   - [data-star-from] star fills grow to their real rating
//   - nav gets a background after the first scroll
// Reduced motion: nothing animates; content is already visible
// (the <html class="js-motion"> flag is never set for them).
// The pinned phone story lives in Story.jsx.
// ============================================================
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Wrap every word of an element's text in <span class="w"><span>…</span></span>,
// keeping nested tags (like <em>) and the spaces between words.
function splitWords(el) {
  Array.from(el.childNodes).forEach((node) => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment()
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return }
        const outer = document.createElement('span'); outer.className = 'w'
        const inner = document.createElement('span'); inner.textContent = part
        outer.appendChild(inner); frag.appendChild(outer)
      })
      node.replaceWith(frag)
    } else if (node.nodeType === 1 && !node.classList.contains('w')) {
      splitWords(node)
    }
  })
}

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    // Don't recalculate every time the mobile address bar shows/hides
    ScrollTrigger.config({ ignoreMobileResize: true })
    window.__motionReady = true
    const html = document.documentElement

    // Nav background (runs for everyone; it's not an animation).
    const nav = document.querySelector('[data-nav]')
    const onScroll = () => nav?.classList.toggle('is-scrolled', window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: reduce)', () => { html.classList.remove('js-motion') })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Hand the "hidden" starting state from CSS over to GSAP, so that
      // if this context is ever reverted everything is visible again.
      // Remove the CSS flag first (same frame, no paint in between) so
      // GSAP doesn't read the CSS offset and add its own on top.
      html.classList.remove('js-motion')
      gsap.set('[data-reveal]', { opacity: 0, y: 28 })
      gsap.set('.hero h1 .w > span', { y: 0, yPercent: 110 })
      gsap.set('.scribble path', { strokeDasharray: 1, strokeDashoffset: 1 })

      // Hero intro
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to('.hero h1 .w > span', { yPercent: 0, duration: 1, stagger: 0.055 }, 0.1)
        .to('.scribble path', { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0.95)
        .from('[data-hero-fade]', { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.1 }, 0.35)
        .from('[data-hero-card]', { autoAlpha: 0, y: 40, rotate: 1.5, duration: 1.1 }, 0.45)

      // Reveal on scroll, in small staggered batches
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      })

      // Count-up numbers
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const to = parseFloat(el.dataset.count)
        const from = parseFloat(el.dataset.from || '0')
        const dec = parseInt(el.dataset.decimals || '0', 10)
        const { prefix = '', suffix = '' } = el.dataset
        const obj = { v: from }
        const render = () => { el.textContent = `${prefix}${obj.v.toFixed(dec)}${suffix}` }
        render()
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: render,
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      // Star fills
      gsap.utils.toArray('[data-star-from]').forEach((el) => {
        gsap.fromTo(el, { width: el.dataset.starFrom }, {
          width: el.dataset.starTo,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      // Guarantee seal: small spin-in
      gsap.from('[data-seal]', {
        rotate: -25, scale: 0.85, duration: 1.2, ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '[data-seal]', start: 'top 85%', once: true },
      })

      // Trusted-by cards: rise and flip up one after another, label lines draw in
      gsap.from('.trusted-label span', {
        scaleX: 0, duration: 0.9, ease: 'power3.out', delay: 0.6,
        scrollTrigger: { trigger: '.trusted', start: 'top 95%', once: true },
      })
      gsap.from('[data-trusted-card]', {
        y: 40, rotationX: -8, autoAlpha: 0, transformPerspective: 900, transformOrigin: '50% 100%',
        duration: 1.3, stagger: 0.15, ease: 'expo.out', delay: 0.7,
        scrollTrigger: { trigger: '.trusted', start: 'top 95%', once: true },
      })

      // Hero drifts up and fades as you scroll past it
      gsap.to('[data-hero-content]', {
        yPercent: -8, autoAlpha: 0.35, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })

      // Thin progress bar under the nav
      gsap.fromTo('.nav-progress', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
      })

      // Section headings rise word by word
      const restore = []
      document.querySelectorAll('.section-head h2, .final h2, .guarantee-card h2').forEach((h) => {
        restore.push([h, h.innerHTML])
        splitWords(h)
        gsap.from(h.querySelectorAll('.w > span'), {
          yPercent: 110, duration: 0.9, stagger: 0.045, ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 88%', once: true },
        })
      })

      // Guarantee seal ring turns with the scroll
      gsap.to('.seal-ring', {
        rotate: 360, ease: 'none',
        scrollTrigger: { trigger: '#guarantee', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      })

      // Parallax: the hero waves drift slower than the page
      gsap.to('.hero-bg', {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })

      // Results cards: the big numbers pop in with a little overshoot
      gsap.utils.toArray('.result').forEach((r, i) => {
        gsap.from(r, {
          scale: 0.94, autoAlpha: 0, duration: 0.7, delay: i * 0.08, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: r, start: 'top 90%', once: true },
        })
      })

      // Fonts/images can shift layout after load
      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      return () => {
        window.removeEventListener('load', refresh)
        restore.forEach(([h, html]) => { h.innerHTML = html })
        // Put every counter back to its real final value.
        gsap.utils.toArray('[data-count]').forEach((el) => {
          const { prefix = '', suffix = '' } = el.dataset
          el.textContent = `${prefix}${parseFloat(el.dataset.count).toFixed(parseInt(el.dataset.decimals || '0', 10))}${suffix}`
        })
      }
    })

    // Mouse-only polish: magnetic buttons and a 3D tilt on the proof card
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const offs = []
      gsap.utils.toArray('[data-magnetic]').forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' })
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' })
        const move = (e) => {
          const r = btn.getBoundingClientRect()
          xTo((e.clientX - (r.left + r.width / 2)) * 0.28)
          yTo((e.clientY - (r.top + r.height / 2)) * 0.38)
        }
        const leave = () => { xTo(0); yTo(0) }
        btn.addEventListener('pointermove', move)
        btn.addEventListener('pointerleave', leave)
        offs.push(() => { btn.removeEventListener('pointermove', move); btn.removeEventListener('pointerleave', leave) })
      })
      // Cards with a glow that follows the mouse (sets --gx / --gy)
      gsap.utils.toArray('[data-glow]').forEach((card) => {
        const onGlow = (e) => {
          const r = card.getBoundingClientRect()
          card.style.setProperty('--gx', `${e.clientX - r.left}px`)
          card.style.setProperty('--gy', `${e.clientY - r.top}px`)
        }
        card.addEventListener('pointermove', onGlow)
        offs.push(() => card.removeEventListener('pointermove', onGlow))
      })

      // Soft spotlight that follows the mouse in the hero
      const spot = document.querySelector('[data-spotlight]')
      if (spot) {
        const sx = gsap.quickTo(spot, '--mx', { duration: 0.6, ease: 'power3.out' })
        const sy = gsap.quickTo(spot, '--my', { duration: 0.6, ease: 'power3.out' })
        const onSpot = (e) => {
          const r = spot.getBoundingClientRect()
          sx(((e.clientX - r.left) / r.width) * 100)
          sy(((e.clientY - r.top) / r.height) * 100)
        }
        spot.addEventListener('pointermove', onSpot)
        offs.push(() => spot.removeEventListener('pointermove', onSpot))
      }
      gsap.utils.toArray('[data-tilt]').forEach((card) => {
        gsap.set(card, { transformPerspective: 900 })
        const amt = parseFloat(card.dataset.tilt) || 10 // degrees, set per element
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.9, ease: 'power2.out' })
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.9, ease: 'power2.out' })
        const lift = gsap.quickTo(card, 'y', { duration: 0.9, ease: 'power2.out' })
        const move = (e) => {
          const r = card.getBoundingClientRect()
          ry(((e.clientX - r.left) / r.width - 0.5) * amt)
          rx(-((e.clientY - r.top) / r.height - 0.5) * amt)
          if (card.dataset.lift) lift(-4)
        }
        const leave = () => { rx(0); ry(0); if (card.dataset.lift) lift(0) }
        card.addEventListener('pointermove', move)
        card.addEventListener('pointerleave', leave)
        offs.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave) })
      })
      return () => offs.forEach((off) => off())
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      mm.revert()
      html.classList.remove('js-motion')
    }
  }, [])

  return null
}
