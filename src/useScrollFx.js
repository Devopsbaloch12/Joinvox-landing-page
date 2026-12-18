import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Elements whose scroll progress drives an effect in styles.css ("Scroll choreography").
const FX_SELECTOR = [
  '.hero', '.manifesto', '.section-head', '.demo-band', '.network-band', '.network-art', '.cinematic', '.band.dark',
  '.strings-band', '.strings-art', '.cta', '.problems', '.agents', '.uc', '.roi', '.steps', '.work',
  '.trust-grid', '.timeline', '.founder-intro', '.journey', '.big-marquee', '.speed', '.cta-banner',
].join(',')

// Section id -> label shown next to the Vox rail.
const SECTION_LABELS = {
  top: 'Meet Vox', manifesto: 'Why Vox', demo: 'Live demo', 'how-it-helps': 'The problem', connections: 'One brain',
  agents: 'Agents', 'use-cases': 'Industries', roi: 'Your ROI', how: 'How it works',
  control: 'You stay in control', founder: 'The builder', faq: 'Questions', book: 'Get started',
}

const clamp01 = (n) => Math.min(1, Math.max(0, n))

// Writes three CSS variables on each tracked element, all 0 to 1:
//   --e  enter: 0 when its top reaches the bottom of the screen, 1 when it is well in view
//   --p  pass:  0 entering, 1 when it has fully scrolled past
//   --x  exit:  how far it has scrolled up out of view (used by the hero)
//   --pin pin:  progress through a tall pinned section (used by the manifesto)
// plus --scroll on <html> for the progress bar and the Vox rail.
export function useScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const root = document.documentElement
    const elements = [...document.querySelectorAll(FX_SELECTOR)]
    const sections = [...document.querySelectorAll('section[id]')].filter((s) => SECTION_LABELS[s.id])
    const railLabel = document.querySelector('.rail-label')
    let currentLabel = ''
    let frame = 0
    root.classList.add('fx')

    function update(force) {
      frame = 0
      const vh = window.innerHeight
      const maxScroll = Math.max(1, root.scrollHeight - vh)
      root.style.setProperty('--scroll', clamp01(window.scrollY / maxScroll).toFixed(4))

      for (const el of elements) {
        const r = el.getBoundingClientRect()
        // Skip far-away elements after the first pass; they keep their last values.
        if (!force && (r.bottom < -vh || r.top > vh * 2)) continue
        el.style.setProperty('--e', clamp01((vh - r.top) / (vh * 0.75)).toFixed(3))
        el.style.setProperty('--p', clamp01((vh - r.top) / (vh + r.height)).toFixed(3))
        el.style.setProperty('--x', clamp01(-r.top / Math.max(r.height, 1)).toFixed(3))
        if (r.height > vh) el.style.setProperty('--pin', clamp01(-r.top / (r.height - vh)).toFixed(3))
      }

      const hero = document.querySelector('.hero')
      if (hero) root.classList.toggle('past-hero', hero.getBoundingClientRect().bottom < vh * 0.35)

      const middle = vh / 2
      const active = sections.find((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= middle && r.bottom >= middle
      })
      const label = active ? SECTION_LABELS[active.id] : currentLabel
      if (railLabel && label !== currentLabel) {
        currentLabel = label
        railLabel.textContent = label
      }
    }

    // Smooth, weighted scrolling. Lenis eases the real scroll position, so every effect glides.
    const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -72 } })
    let lenisFrame = 0
    const loop = (time) => {
      lenis.raf(time)
      lenisFrame = requestAnimationFrame(loop)
    }
    lenisFrame = requestAnimationFrame(loop)

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => update(false))
    }
    const onResize = () => update(true)

    update(true)
    lenis.on('scroll', onScroll)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(lenisFrame)
      lenis.destroy()
      window.removeEventListener('resize', onResize)
      root.classList.remove('fx')
    }
  }, [])
}
