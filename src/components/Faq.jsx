import SectionHead from './SectionHead.jsx'
import { FAQS } from '../content.js'

export default function Faq() {
  return (
    <section className="section" id="faq" data-sector="Queries">
      <div className="wrap faq">
        <SectionHead code="06" label="FAQ" title={<>Got <em>questions?</em></>} />
        <div className="faq-list reveal">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span>&gt;</span>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
