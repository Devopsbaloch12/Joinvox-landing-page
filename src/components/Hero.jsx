import Hologram from './Hologram.jsx'
import VoxConsole from './VoxConsole.jsx'
import WaitlistForm from './WaitlistForm.jsx'
import { useVox } from '../useVox.js'
import { PRODUCT, HERO_SUGGESTIONS } from '../content.js'

export default function Hero() {
  const vox = useVox()
  // Mouse position as -1..1, used by the SVG reactor layers (shown until the 3D hologram loads).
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
          <Hologram />
          <VoxConsole vox={vox} label="TALK TO VOX // LIVE" suggestions={HERO_SUGGESTIONS} idPrefix="hero-vox" />
        </div>
      </div>
    </section>
  )
}
