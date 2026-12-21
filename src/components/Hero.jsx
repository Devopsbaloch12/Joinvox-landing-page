import { useEffect, useState } from 'react'
import Reactor from './Reactor.jsx'
import WaitlistForm from './WaitlistForm.jsx'
import { PRODUCT, HERO_COMMANDS } from '../content.js'
import { useTypewriter } from '../useTypewriter.js'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Cycles through the example voice commands.
function useCommandIndex(ms) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % HERO_COMMANDS.length), ms)
    return () => clearInterval(id)
  }, [ms])
  return index
}

// Live transcript under the reactor: the command types out, then the tool calls report OK.
function Transcript() {
  const command = HERO_COMMANDS[useCommandIndex(5200)]
  const typed = useTypewriter(command.said, 28)
  const done = typed.length === command.said.length
  return (
    <div className="panel transcript" data-label="VOICE INPUT // LIVE">
      <p className="said">&gt; {typed}<span className={done ? 'caret off' : 'caret'} /></p>
      <ul>
        {done && command.tools.map((t, i) => (
          <li key={t} style={{ animationDelay: `${0.2 + i * 0.4}s` }}><span>{t}</span><b>OK</b></li>
        ))}
      </ul>
    </div>
  )
}

export default function Hero() {
  // Mouse position as -1..1, used by the reactor layers for parallax.
  const handleMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    e.currentTarget.style.setProperty('--my', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
  }

  return (
    <section className="hero" id="top" data-sector="Core" onMouseMove={handleMove}>
      <div className="streaks" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hud-label rise"><i className="live-dot" />{PRODUCT.stage}</p>
          <h1 className="hero-title">
            <span className="rise" style={{ '--d': 1 }}>Say it.</span>
            <span className="rise accent" style={{ '--d': 2 }}>Vox does it.</span>
          </h1>
          <p className="hero-intro rise" style={{ '--d': 3 }}>{PRODUCT.intro}</p>
          <div className="rise" style={{ '--d': 4 }}>
            <WaitlistForm compact idPrefix="hero" />
            <p className="hero-note">VOICE FIRST · ANY MCP SERVER · ENGINEERED BY ARBAZ BALOCH</p>
          </div>
        </div>
        <div className="hero-visual rise" style={{ '--d': 2 }}>
          <Reactor />
          <Transcript />
        </div>
      </div>
    </section>
  )
}
