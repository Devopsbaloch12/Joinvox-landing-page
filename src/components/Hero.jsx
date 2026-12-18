import { useEffect, useState } from 'react'
import VoxBot from './VoxBot.jsx'
import Icon from './Icon.jsx'
import { BOOKING_URL, HERO_VERBS, HERO_FACTS, HERO_FEED } from '../content.js'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Steps through a list on a timer (paused for people who prefer less motion).
function useTicker(length, ms) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return undefined
    const id = setInterval(() => setIndex((i) => i + 1), ms)
    return () => clearInterval(id)
  }, [length, ms])
  return index
}

// Three note slots around Vox; each shows a different item from the live feed.
function FeedBubble({ slot, tick }) {
  const item = HERO_FEED[(tick + slot * 3) % HERO_FEED.length]
  return (
    <div className={`bubble b${slot + 1}`} key={`${slot}-${tick}`}>
      <span><Icon name={item.icon} size={14} strokeWidth={2.8} /></span>{item.text}
    </div>
  )
}

export default function Hero() {
  const verb = HERO_VERBS[useTicker(HERO_VERBS.length, 2200) % HERO_VERBS.length]
  const feedTick = useTicker(HERO_FEED.length, 3400)

  // Spotlight follows the mouse, and Vox turns its head to look at it.
  const handleMouseMove = (e) => {
    const hero = e.currentTarget
    const box = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', `${e.clientX - box.left}px`)
    hero.style.setProperty('--my', `${e.clientY - box.top}px`)
    hero.style.setProperty('--lx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    hero.style.setProperty('--ly', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
  }

  const headline = ['Your', 'AI', 'team']
  return (
    <section className="hero" id="top" onMouseMove={handleMouseMove}>
      <div className="hero-scene">
        <div className="hero-orbit" aria-hidden="true" />
        {[0, 1, 2].map((slot) => <FeedBubble key={slot} slot={slot} tick={feedTick} />)}
        <VoxBot />
      </div>

      <div className="hero-copy">
        <p className="pill"><span className="live-dot" />Meet Vox · Agents as a Service</p>
        <h1>
          {headline.map((w, i) => <span key={w}><span className="h-word" style={{ '--d': i }}>{w}</span>{' '}</span>)}
          <br />
          <span className="h-word" style={{ '--d': 3 }}>that</span>{' '}
          <span className="rotator" aria-hidden="true"><span key={verb}>{verb}</span></span>
          <span className="sr-only">{HERO_VERBS.join(', ')}</span>
          <br />
          <span className="h-word" style={{ '--d': 4 }}>while</span>{' '}
          <span className="h-word" style={{ '--d': 5 }}>you</span>{' '}
          <span className="h-word" style={{ '--d': 6 }}>sleep.</span>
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
    </section>
  )
}
