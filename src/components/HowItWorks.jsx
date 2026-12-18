import { STEPS } from '../content.js'

export default function HowItWorks() {
  return (
    <section className="band ice" id="how">
      <div className="wrap">
        <div className="section-head">
          <h2>From first call to working agent.</h2>
          <p className="lead">Your part is one conversation and access to the tools you want connected. We do everything else.</p>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.title} className="step">
              <small>{s.when}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
