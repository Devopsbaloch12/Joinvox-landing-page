import SectionHead from './SectionHead.jsx'
import { STEPS } from '../content.js'

export default function HowItWorks() {
  return (
    <section className="section" id="how" data-sector="Protocol">
      <div className="wrap">
        <SectionHead code="01" label="How it works" title={<>You talk. <em>Vox works.</em></>} />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.step} className="panel reveal" data-label={`STEP ${s.step}`} style={{ '--i': i }}>
              <span className="step-num">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
