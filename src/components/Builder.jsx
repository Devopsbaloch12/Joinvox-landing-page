import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { BUILDER, PROJECTS } from '../content.js'

const CORNERS = ['tl', 'tr', 'bl', 'br']

// The person behind Vox: a portrait that suits up (armour corners lock on, the photo powers on),
// count-up stats, then the projects as a grid of armour-plate cards.
export default function Builder() {
  const [first, last] = BUILDER.name.split(' ')
  return (
    <section className="section" id="builder" data-sector="Operator">
      <div className="wrap">
        <SectionHead code="05" label="The builder" title={<>Engineered by <em>{BUILDER.name}.</em></>} />

        <div className="operator reveal">
          <figure className="op-photo">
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

        <p className="hud-label missions-label"><b>LOG</b> // Mission log · {PROJECTS.length} projects</p>
        <ol className="missions">
          {PROJECTS.map((p, i) => {
            const Card = p.url ? 'a' : 'div'
            const linkProps = p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {}
            const live = p.tag.startsWith('Now')
            return (
              <li key={p.name} className="reveal" style={{ '--i': i % 3 }}>
                <Card className={`mission panel${live ? ' live' : ''}`} {...linkProps}>
                  <span className="mission-shot">
                    {p.image ? <img src={p.image} alt="" loading="lazy" /> : <b>{p.name}</b>}
                  </span>
                  <span className="mission-meta">
                    <span className="mission-id">M-{String(i + 1).padStart(2, '0')}</span>
                    <span className="mission-status">{p.tag}</span>
                  </span>
                  <b className="mission-name">{p.name}</b>
                  <span className="mission-kind">{p.kind}</span>
                  <span className="mission-link">{p.domain}{p.url && <Icon name="arrow" size={14} strokeWidth={2.4} />}</span>
                </Card>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
