import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import Reactor from './Reactor.jsx'
import VoxConsole from './VoxConsole.jsx'
import WaitlistForm from './WaitlistForm.jsx'
import { CHAPTERS, chapterAt, chapterVisibility, chapterProgress, projectIndexAt, progressForProject, clamp01 } from '../flight/path.js'
import { PRODUCT, STEPS, CONNECTORS, BUILDER, PROJECTS, HERO_SUGGESTIONS, BUILDER_SUGGESTIONS } from '../content.js'
import { useVox } from '../useVox.js'
import { scrollToY } from '../scroll.js'

const byId = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]))

// Scroll position (page y) at which the flight reaches progress p.
function scrollYFor(track, p) {
  const top = track.getBoundingClientRect().top + window.scrollY
  return top + p * (track.offsetHeight - window.innerHeight)
}

// The whole site as one 3D flight. Scrolling the tall track moves the camera along the path in
// flight/path.js; the 3D scene (flight/scene.js, loaded with three.js after the page) is pinned behind
// the text. Each chapter's text fades in and out around its part of the flight.
// Without WebGL, or with reduced motion, the chapters simply stack as a normal page ("static").
export default function Flight() {
  const track = useRef(null)
  const host = useRef(null)
  const chapters = useRef({})
  const flash = useRef(null)
  const [mode, setMode] = useState('loading') // loading | live | static
  const [project, setProject] = useState(0)
  const talkVox = useVox()
  const builderVox = useVox()

  // 3D scene.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode('static'); return undefined }
    let disposed = false
    let flight = null
    const getProgress = () => {
      const r = track.current.getBoundingClientRect()
      return clamp01(-r.top / Math.max(1, r.height - window.innerHeight))
    }
    import('../flight/scene.js')
      .then(({ startFlight }) => (disposed ? null : startFlight(host.current, {
        getProgress, apps: CONNECTORS, projects: PROJECTS, portrait: BUILDER.photo, onReady: () => setMode('live'),
      })))
      .then((f) => {
        flight = f
        if (disposed) f?.dispose()
        else if (!f) setMode('static')
      })
      .catch(() => setMode('static'))
    return () => { disposed = true; flight?.dispose() }
  }, [])

  // Chapter text: fade and scale with scroll, light up the HUD sector, flash white on the final dive.
  useEffect(() => {
    if (mode === 'static') return undefined
    let frame = 0
    let lastProject = -1
    const update = () => {
      frame = 0
      const el = track.current
      const r = el.getBoundingClientRect()
      const p = clamp01(-r.top / Math.max(1, r.height - window.innerHeight))
      for (const c of CHAPTERS) {
        const node = chapters.current[c.id]
        if (!node) continue
        const vis = chapterVisibility(c, p)
        const leaving = chapterProgress(c, p) > 0.5 && c.end < 1
        const scale = leaving ? 1 + (1 - vis) * 0.14 : 0.9 + vis * 0.1
        node.style.opacity = vis.toFixed(3)
        node.style.transform = `translate3d(0, ${((leaving ? -1 : 1) * (1 - vis) * 40).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`
        node.classList.toggle('is-active', vis > 0.5)
      }
      el.dataset.sector = chapterAt(p).sector
      const dive = byId.waitlist.start
      if (flash.current) flash.current.style.opacity = Math.max(0, 1 - Math.abs(p - dive) / 0.035).toFixed(3)
      const i = projectIndexAt(p, PROJECTS.length)
      if (i !== lastProject) { lastProject = i; setProject(i) }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [mode])

  // Asking Vox about a project flies the camera to it.
  useEffect(() => {
    const focus = builderVox.result?.focus
    if (!focus || mode !== 'live') return
    const i = PROJECTS.findIndex((p) => p.name === focus)
    if (i >= 0) scrollToY(scrollYFor(track.current, progressForProject(i, PROJECTS.length)), 3)
  }, [builderVox.result, mode])

  const ref = (id) => (node) => { chapters.current[id] = node }
  const sectionId = (id) => (mode === 'static' ? id : undefined)
  const current = PROJECTS[project]
  const [first, last] = BUILDER.name.split(' ')

  return (
    <div className={`flight is-${mode}`} ref={track} data-sector="Launch">
      {/* Menu targets: in the flight they mark scroll positions; in the static page the sections carry the ids. */}
      {mode !== 'static' && CHAPTERS.map((c) => (
        <span key={c.id} id={c.id} className="flight-anchor" style={{ '--at': c.start + (c.end - c.start) * 0.35 }} />
      ))}
      <div className="flight-stage">
        <div className="flight-canvas" ref={host} aria-hidden="true" />
        <div className="flight-flash" ref={flash} aria-hidden="true" />

        <section className="chapter chapter-top" ref={ref('top')} id={sectionId('top')} aria-label="Vox">
          <div className="wrap">
            <p className="hud-label"><i className="live-dot" />{PRODUCT.stage}</p>
            <h1 className="hero-title"><span>Say it.</span><span className="accent">Vox does it.</span></h1>
            <p className="hero-intro">{PRODUCT.intro}</p>
            <WaitlistForm compact idPrefix="hero" />
            <p className="scroll-cue"><span />Scroll to suit up</p>
          </div>
          <div className="static-visual"><Reactor /></div>
        </section>

        <section className="chapter chapter-suit" ref={ref('suit')} id={sectionId('suit')} aria-label="Suit-up">
          <div className="wrap">
            <p className="hud-label"><b>01</b> // Suit-up</p>
            <h2>Your apps. Your voice. <em>One AI suit.</em></h2>
            <p className="chapter-lead">Vox wraps around the tools you already use and runs them for you. You talk, it moves.</p>
          </div>
        </section>

        <section className="chapter chapter-how" ref={ref('how')} id={sectionId('how')} aria-label="How it works">
          <div className="wrap">
            <p className="hud-label"><b>02</b> // How it works</p>
            <h2>You talk. <em>Vox works.</em></h2>
            <ol className="flight-steps">
              {STEPS.map((s) => (
                <li key={s.step} className="panel"><b>{s.step}</b><h3>{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="chapter chapter-mcp" ref={ref('mcp')} id={sectionId('mcp')} aria-label="MCP">
          <div className="wrap">
            <p className="hud-label"><b>03</b> // Model Context Protocol</p>
            <h2>If it speaks MCP, <em>Vox can use it.</em></h2>
            <p className="chapter-lead">MCP is the open standard that lets AI agents use apps and tools. Plug in any MCP server, or wrap your own API in one, and Vox picks it up.</p>
            <p className="chapter-note">{CONNECTORS.join(' · ')} · and any other MCP server</p>
          </div>
        </section>

        <section className="chapter chapter-commands" ref={ref('commands')} id={sectionId('commands')} aria-label="Talk to Vox">
          <div className="wrap">
            <div className="chapter-copy">
              <p className="hud-label"><b>04</b> // Live</p>
              <h2>Talk to it. <em>Right now.</em></h2>
              <p className="chapter-lead">Tap the mic and give Vox a job. Watch the core react while it works.</p>
            </div>
            <VoxConsole vox={talkVox} label="TALK TO VOX // LIVE" suggestions={HERO_SUGGESTIONS} idPrefix="talk" />
          </div>
        </section>

        <section className="chapter chapter-builder" ref={ref('builder')} id={sectionId('builder')} aria-label="The builder">
          <div className="wrap">
            <div className="builder-card">
              <img className="static-photo" src={BUILDER.photo} alt={`${BUILDER.name}, ${BUILDER.role}`} />
              <p className="hud-label"><b>05</b> // The builder</p>
              <h2 className="op-name"><span>{first}</span> <em>{last}</em></h2>
              <p className="op-role">{BUILDER.role}</p>
              <ul className="op-stats">
                {BUILDER.stats.map((s) => (
                  <li key={s.label} className="panel"><b>{s.value}{s.suffix}</b><span>{s.label}</span></li>
                ))}
              </ul>
              <VoxConsole vox={builderVox} label="ASK VOX // ABOUT ARBAZ" suggestions={BUILDER_SUGGESTIONS} idPrefix="builder" />
            </div>
          </div>
        </section>

        <section className={`chapter chapter-missions side-${project % 2 ? 'left' : 'right'}`} ref={ref('missions')} id={sectionId('missions')} aria-label="Projects">
          <div className="wrap">
            <p className="hud-label"><b>06</b> // Mission log</p>
            <ol className="flight-missions">
              {PROJECTS.map((p, i) => (
                <li key={p.name} className={`panel${i === project ? ' is-current' : ''}`}>
                  <span className="mission-meta"><span className="mission-id">M-{String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span><span className="mission-status">{p.tag}</span></span>
                  {p.image && <img className="static-shot" src={p.image} alt="" loading="lazy" />}
                  <b className="mission-name">{p.name}</b>
                  <span className="mission-kind">{p.kind}</span>
                  {p.url
                    ? <a className="mission-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.domain}<Icon name="arrow" size={14} strokeWidth={2.4} /></a>
                    : <span className="mission-link">{p.domain}</span>}
                </li>
              ))}
            </ol>
            <p className="mission-progress" aria-hidden="true">{PROJECTS.map((p, i) => <i key={p.name} className={i === project ? 'on' : ''} />)}</p>
          </div>
        </section>

        <section className="chapter chapter-waitlist" ref={ref('waitlist')} id={sectionId('waitlist')} aria-label="Early access">
          <div className="wrap">
            <div>
              <p className="hud-label"><b>07</b> // Early access</p>
              <h2>Be first to <em>suit up.</em></h2>
              <p className="chapter-lead">Vox is opening in small batches. Request access and tell us the first job you would hand it.</p>
            </div>
            <div className="panel waitlist-card" data-label="ACCESS REQUEST // TERMINAL">
              <p className="terminal-line">&gt; VOX EARLY ACCESS PROGRAM <span className="caret" /></p>
              <WaitlistForm idPrefix="wl" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
