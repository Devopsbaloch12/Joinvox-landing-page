import { useEffect, useState } from 'react'
import VoxBot from './VoxBot.jsx'
import NetworkCanvas from './NetworkCanvas.jsx'
import Icon from './Icon.jsx'
import { BOOKING_URL, HERO_VERBS, HERO_FACTS } from '../content.js'

// Cycles through what Vox does, one verb at a time.
function useRotatingWord(words, ms = 2200) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), ms)
    return () => clearInterval(id)
  }, [words, ms])
  return words[index]
}

export default function Hero() {
  const verb = useRotatingWord(HERO_VERBS)

  // Moves the soft spotlight with the mouse.
  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <section className="hero" id="top" onMouseMove={handleMouseMove}>
      <div className="hero-copy">
        <p className="pill"><span className="live-dot" />Meet Vox · Agents as a Service</p>
        <h1>
          Your AI team<br />
          that <span className="rotator" aria-hidden="true"><span key={verb}>{verb}</span></span>
          <span className="sr-only">{HERO_VERBS.join(', ')}</span>
          <br />while you sleep.
        </h1>
        <p className="lead">
          Vox replies to your customers, chases your leads, books appointments and clears your inbox
          on WhatsApp, email and your website. We build it, train it on your business and run it for you.
        </p>
        <div className="row">
          <a className="btn glow" href={BOOKING_URL}>Get your free agent plan <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
          <a className="btn ghost" href="#roi">Calculate your ROI</a>
        </div>
        <dl className="hero-facts">
          {HERO_FACTS.map((f) => (
            <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>
          ))}
        </dl>
      </div>

      <div className="hero-scene">
        <NetworkCanvas className="hero-net" />
        <div className="bubble b1"><span><Icon name="check" size={14} strokeWidth={3} /></span>Trial booked for Thu 7pm</div>
        <div className="bubble b2"><span><Icon name="mail" size={14} strokeWidth={2.6} /></span>51 emails handled overnight</div>
        <div className="bubble b3"><span><Icon name="chat" size={14} strokeWidth={2.6} /></span>New WhatsApp lead replied</div>
        <VoxBot />
      </div>
    </section>
  )
}
