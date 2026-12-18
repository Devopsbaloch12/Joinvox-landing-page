import { FAQS } from '../content.js'

export default function Faq() {
  return (
    <section className="band" id="faq">
      <div className="wrap faq">
        <h2>Questions before you hire one.</h2>
        <div>
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
