import { TRUST } from '../content.js'

export default function Trust() {
  return (
    <section className="band">
      <div className="wrap trust">
        <h2>AI that works for you, not instead of you.</h2>
        <div className="trust-grid">
          {TRUST.map((t) => (
            <div key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
