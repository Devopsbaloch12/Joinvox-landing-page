import Icon from './Icon.jsx'
import SectionHead from './SectionHead.jsx'
import { FEATURES } from '../content.js'

export default function Features() {
  return (
    <section className="section" id="features" data-sector="Systems">
      <div className="wrap">
        <SectionHead code="04" label="Why Vox" title={<>An agent, <em>not a chatbot.</em></>} />
        <div className="features">
          {FEATURES.map((f, i) => (
            <article key={f.title} className="panel feature reveal" data-label={`SYS-0${i + 1}`} style={{ '--i': i }}>
              <span className="feature-icon"><Icon name={f.icon} size={22} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
