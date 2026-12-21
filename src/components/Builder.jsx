import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import VoxConsole from './VoxConsole.jsx'
import { BUILDER, PROJECTS, BUILDER_SUGGESTIONS } from '../content.js'
import { useVox } from '../useVox.js'

const CORNERS = ['tl', 'tr', 'bl', 'br']

// The project Vox shows as a hologram: the screenshot projected above a light beam.
function ProjectedFile({ project }) {
  return (
    <div className="panel projected" data-label="PROJECTED FILE // DOSSIER">
      <div className="projected-screen" key={project.name}>
        {project.image ? <img src={project.image} alt={`${project.name} screenshot`} /> : <b>{project.name}</b>}
        <span className="projected-lines" aria-hidden="true" />
      </div>
      <span className="projected-beam" aria-hidden="true" />
      <div className="projected-info">
        <span className="mission-status">{project.tag}</span>
        <b>{project.name}</b>
        <span>{project.kind}</span>
        {project.url
          ? <a href={project.url} target="_blank" rel="noopener noreferrer">{project.domain}<Icon name="arrow" size={14} strokeWidth={2.4} /></a>
          : <em>{project.domain}</em>}
      </div>
    </div>
  )
}

// The person behind Vox. Visitors ask Vox about him (by voice or text); the project it talks about
// is projected as a hologram and its card lights up. Each card can also ask Vox about itself.
export default function Builder() {
  const vox = useVox()
  const [focus, setFocus] = useState(PROJECTS[0].name)
  const [first, last] = BUILDER.name.split(' ')
  const dossier = useRef(null)

  // A card's Ask Vox button: bring the console into view, then ask.
  const askAbout = (name) => {
    dossier.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    vox.ask(`Tell me about ${name}`)
  }

  useEffect(() => { if (vox.result?.focus) setFocus(vox.result.focus) }, [vox.result])
  const project = PROJECTS.find((p) => p.name === focus)
  const speakingAbout = vox.status !== 'idle' && vox.result?.focus

  return (
    <section className="section builder" id="builder" data-sector="Operator">
      <div className="wrap">
        <SectionHead code="05" label="The builder" title={<>Ask Vox about <em>its builder.</em></>}
          lead="Vox knows the person who built it. Tap the mic and ask, or pick a question." />

        <div className="operator reveal">
          <figure className={`op-photo${vox.status === 'speaking' ? ' is-talking' : ''}`}>
            <img src={BUILDER.photo} alt={`${BUILDER.name}, ${BUILDER.role}`} width="736" height="736" />
            {CORNERS.map((c, i) => <span key={c} className={`op-corner ${c}`} style={{ '--i': i }} aria-hidden="true" />)}
            <span className="op-scan" aria-hidden="true" />
            <figcaption><i className="live-dot" />ID VERIFIED · OPERATOR 001</figcaption>
          </figure>

          <div className="op-info">
            <p className="hud-label"><b>ID-001</b> // Operator profile</p>
            <h3 className="op-name"><span>{first}</span> <em>{last}</em></h3>
            <p className="op-role">{BUILDER.role}</p>
            <ul className="op-stats">
              {BUILDER.stats.map((s, i) => (
                <li key={s.label} className="panel" style={{ '--n': s.value, '--i': i }}>
                  <b><span className="count" aria-hidden="true" />{s.suffix}<span className="sr-only">{s.value}{s.suffix}</span></b>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
            {BUILDER.bio.map((p) => <p key={p} className="op-bio">{p}</p>)}
          </div>
        </div>

        <div className="dossier reveal" ref={dossier}>
          <VoxConsole vox={vox} label="ASK VOX // ABOUT ARBAZ" suggestions={BUILDER_SUGGESTIONS} idPrefix="builder-vox" />
          <ProjectedFile project={project} />
        </div>

        <p className="hud-label missions-label"><b>LOG</b> // Mission log · {PROJECTS.length} projects</p>
        <ol className="missions">
          {PROJECTS.map((p, i) => (
            <li key={p.name} className="reveal" style={{ '--i': i % 3 }}>
              <article className={`mission panel${p.tag.startsWith('Now') ? ' live' : ''}${p.name === focus ? ' focus' : ''}${p.name === speakingAbout ? ' talking' : ''}`}>
                <span className="mission-shot">
                  {p.image ? <img src={p.image} alt="" loading="lazy" /> : <b>{p.name}</b>}
                </span>
                <span className="mission-meta">
                  <span className="mission-id">M-{String(i + 1).padStart(2, '0')}</span>
                  <span className="mission-status">{p.tag}</span>
                </span>
                <b className="mission-name">{p.name}</b>
                <span className="mission-kind">{p.kind}</span>
                <span className="mission-actions">
                  <button type="button" className="mission-ask" onClick={() => askAbout(p.name)}>
                    <Icon name="mic" size={14} strokeWidth={2.2} />Ask Vox
                  </button>
                  {p.url
                    ? <a className="mission-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.domain}<Icon name="arrow" size={14} strokeWidth={2.4} /></a>
                    : <span className="mission-link">{p.domain}</span>}
                </span>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
