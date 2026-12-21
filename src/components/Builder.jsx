import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { BUILDER, PROJECTS } from '../content.js'

// "Operator profile": the person behind Vox, then a mission log of past projects.
export default function Builder() {
  return (
    <section className="section" id="builder" data-sector="Operator">
      <div className="wrap">
        <SectionHead code="05" label="The builder" title="Built by Arbaz Baloch." />
        <div className="panel operator reveal" data-label="OPERATOR PROFILE // ID-001">
          <figure className="operator-photo">
            <img src={BUILDER.photo} alt={`${BUILDER.name}, ${BUILDER.role}`} loading="lazy" />
            <span className="scan" aria-hidden="true" />
            <figcaption>ID VERIFIED</figcaption>
          </figure>
          <div className="operator-info">
            <dl className="readout">
              <div><dt>Name</dt><dd>{BUILDER.name}</dd></div>
              <div><dt>Role</dt><dd>{BUILDER.role}</dd></div>
              <div><dt>Experience</dt><dd>4+ years · scalable systems & AI products</dd></div>
              <div><dt>Current</dt><dd>Leading Bytdesk · building Vox</dd></div>
            </dl>
            {BUILDER.bio.map((p) => <p key={p} className="operator-bio">{p}</p>)}
          </div>
        </div>

        <div className="panel missions reveal" data-label="MISSION LOG // PROJECTS">
          <ol>
            {PROJECTS.map((p, i) => {
              const Row = p.url ? 'a' : 'div'
              const linkProps = p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {}
              return (
                <li key={p.name}>
                  <Row className="mission" {...linkProps}>
                    <span className="mission-id">M-{String(i + 1).padStart(2, '0')}</span>
                    <span className="mission-thumb">{p.image ? <img src={p.image} alt="" loading="lazy" /> : <b>{p.name}</b>}</span>
                    <span className="mission-info"><b>{p.name}</b><span>{p.kind}</span></span>
                    <span className={`mission-status${p.tag.startsWith('Now') ? ' live' : ''}`}>{p.tag}</span>
                    <span className="mission-link">{p.domain}{p.url && <Icon name="arrow" size={14} strokeWidth={2.4} />}</span>
                  </Row>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
