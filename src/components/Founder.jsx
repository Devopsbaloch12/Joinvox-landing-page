import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { FOUNDER, CURRENT_VENTURE, EXPERIENCE } from '../content.js'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>01'
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// True once the element has scrolled into view (and stays true).
function useSeen(ref) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (reducedMotion()) { setSeen(true); return undefined }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSeen(true) }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref])
  return seen
}

// Scrambles through random glyphs, locking in the real letters left to right.
function useDecode(text, active, ms = 1400) {
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!active || reducedMotion()) { setShown(text); return undefined }
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / ms)
      const locked = Math.floor(progress * text.length)
      setShown([...text].map((ch, i) => (ch === ' ' || i < locked ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, active, ms])
  return shown
}

// Counts a leading number up from zero, keeping any suffix ("4+" -> 0+, 1+ ... 4+).
function CountUp({ value, active }) {
  const match = /^(\d+)(.*)$/.exec(value)
  const [n, setN] = useState(match ? 0 : null)
  useEffect(() => {
    if (!match) return undefined
    const target = Number(match[1])
    if (!active || reducedMotion()) { setN(active ? target : 0); return undefined }
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1200)
      setN(Math.round(target * (1 - (1 - p) ** 3)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps
  return match ? <>{n}{match[2]}</> : <>{value}</>
}

// Portrait card that tilts toward the mouse, with a moving glare.
function HoloPortrait() {
  const handleMove = (e) => {
    const card = e.currentTarget
    const box = card.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    card.style.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    card.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
    card.style.setProperty('--gx', `${x * 100}%`)
    card.style.setProperty('--gy', `${y * 100}%`)
  }
  const handleLeave = (e) => {
    for (const prop of ['--rx', '--ry', '--gx', '--gy']) e.currentTarget.style.removeProperty(prop)
  }

  return (
    <div className="holo-tilt" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="holo">
        <div className="holo-inner">
          <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.role}`} width="736" height="736" />
          <span className="holo-scan" aria-hidden="true" />
          <span className="holo-glare" aria-hidden="true" />
          <div className="holo-id" aria-hidden="true">
            <span><i className="live-dot" />Online · building</span>
            <span>VOX / CTO</span>
          </div>
        </div>
      </div>
      {FOUNDER.chips.map((chip, i) => (
        <span key={chip} className={`holo-chip c${i + 1}`} aria-hidden="true">{chip}</span>
      ))}
    </div>
  )
}

const JOURNEY = [
  { name: CURRENT_VENTURE.name, tag: 'Now leading', text: CURRENT_VENTURE.text, image: CURRENT_VENTURE.screenshot, alt: CURRENT_VENTURE.screenshotAlt, modules: CURRENT_VENTURE.modules, url: null, domain: 'Agentic SaaS · HR, accounts, inventory' },
  ...EXPERIENCE.map((w) => ({ ...w, tag: w.image ? 'Built & shipped' : 'Frontier AI', alt: `${w.name} website` })),
]

// Pinned on desktop: you scroll down, the career cards travel sideways. Swipeable on phones.
function Journey() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 961px)')
    const fit = () => {
      const section = sectionRef.current
      if (!desktop.matches || reducedMotion()) { section.style.height = ''; return }
      const distance = trackRef.current.scrollWidth - window.innerWidth
      section.style.height = `${window.innerHeight + Math.max(0, distance)}px`
    }
    fit()
    window.addEventListener('resize', fit)
    const late = setTimeout(fit, 1500) // after images and fonts settle
    return () => { window.removeEventListener('resize', fit); clearTimeout(late) }
  }, [])

  return (
    <div className="journey" ref={sectionRef}>
      <div className="journey-stage">
        <div className="journey-head">
          <h3>The journey so far</h3>
          <div className="journey-progress" aria-hidden="true"><span /></div>
        </div>
        <div className="journey-track" ref={trackRef}>
          {JOURNEY.map((j) => {
            const Card = j.url ? 'a' : 'article'
            const linkProps = j.url ? { href: j.url, target: '_blank', rel: 'noopener noreferrer' } : {}
            return (
              <Card key={j.name} className={`journey-card${j.tag === 'Now leading' ? ' now' : ''}`} {...linkProps}>
                <div className="journey-shot">
                  {j.image
                    ? (
                      <div className="journey-browser">
                        <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{j.domain}</span></div>
                        <img src={j.image} alt={j.alt} loading="lazy" />
                      </div>
                    )
                    : <span className="journey-type">{j.name}<small>Frontier model project</small></span>}
                </div>
                <div className="journey-info">
                  <span className="journey-tag">{j.tag === 'Now leading' && <i className="live-dot" />}{j.tag}</span>
                  <h4>{j.name}</h4>
                  <p>{j.text}</p>
                  {j.modules && <ul className="journey-modules">{j.modules.map((m) => <li key={m}>{m}</li>)}</ul>}
                  {j.url && <span className="work-link">{j.domain} <Icon name="arrow" size={14} strokeWidth={2.6} /></span>}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Founder() {
  const introRef = useRef(null)
  const seen = useSeen(introRef)
  const name = useDecode(FOUNDER.name.toUpperCase(), seen)

  return (
    <section className="founder-band" id="founder">
      <div className="founder-intro" ref={introRef}>
        <p className="founder-bgname" aria-hidden="true">{FOUNDER.name} · {FOUNDER.name} ·</p>
        <div className="wrap founder-grid">
          <HoloPortrait />
          <div className="founder-copy">
            <p className="pill">Meet the developer behind Vox</p>
            <h2 aria-label={FOUNDER.name}><span aria-hidden="true">{name}</span></h2>
            <p className="founder-role">{FOUNDER.role}</p>
            {FOUNDER.bio.map((p) => <p key={p} className="lead">{p}</p>)}
            <dl className="founder-facts">
              {FOUNDER.facts.map((f) => (
                <div key={f.label}><dt><CountUp value={f.value} active={seen} /></dt><dd>{f.label}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <Journey />
    </section>
  )
}
