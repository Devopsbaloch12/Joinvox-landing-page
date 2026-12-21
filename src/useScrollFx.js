import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setLenis } from './scroll.js'

const clamp01 = (n) => Math.min(1, Math.max(0, n))

// Smooth scrolling (Lenis) and the scroll-driven parts of the HUD:
//   .reveal elements get the class "on" the first time they come into view (they power on in CSS)
//   .statement gets --pin, its progress through the pinned section (0 to 1)
//   the HUD shows the scroll percentage and the name of the section in the middle of the screen
export function useScrollFx() {
  useEffect(() => {
    const root = document.documentElement
    const reveals = document.querySelectorAll('.reveal')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      reveals.forEach((el) => el.classList.add('on'))
      return undefined
    }
    root.classList.add('fx')

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('on')
          io.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px -4% 0px' })
    reveals.forEach((el) => io.observe(el))

    const statement = document.querySelector('.statement')
    const sectors = [...document.querySelectorAll('[data-sector]')]
    const sectorName = document.querySelector('.hud-sector-name')
    const scrollPct = document.querySelector('.hud-scroll-pct')
    const marker = document.querySelector('.hud-marker')
    let frame = 0

    function update() {
      frame = 0
      const vh = window.innerHeight
      const progress = clamp01(window.scrollY / Math.max(1, root.scrollHeight - vh))
      // Move the marker directly: a custom property on <html> would restyle the whole page every frame.
      if (marker) marker.style.transform = `translateY(${(progress * marker.parentElement.clientHeight).toFixed(1)}px)`
      if (scrollPct) scrollPct.textContent = String(Math.round(progress * 100)).padStart(3, '0')

      if (statement) {
        const r = statement.getBoundingClientRect()
        statement.style.setProperty('--pin', clamp01(-r.top / Math.max(1, r.height - vh)).toFixed(3))
      }

      const active = sectors.find((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= vh / 2 && r.bottom >= vh / 2
      })
      if (active && sectorName && sectorName.textContent !== active.dataset.sector) {
        sectorName.textContent = active.dataset.sector
      }
    }

    const lenis = new Lenis({ lerp: 0.12, anchors: true })
    setLenis(lenis)
    let lenisFrame = 0
    const loop = (time) => {
      lenis.raf(time)
      lenisFrame = requestAnimationFrame(loop)
    }
    lenisFrame = requestAnimationFrame(loop)

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    lenis.on('scroll', onScroll)
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(lenisFrame)
      setLenis(null)
      lenis.destroy()
      io.disconnect()
      window.removeEventListener('resize', update)
      root.classList.remove('fx')
    }
  }, [])
}
