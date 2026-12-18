import { MANIFESTO, MANIFESTO_GLOW } from '../content.js'

// A pinned full-screen statement whose words light up one by one as you scroll through it.
export default function Manifesto() {
  const words = MANIFESTO.split(' ')
  return (
    <section className="manifesto" id="manifesto" style={{ '--n': words.length }}>
      <div className="pin-stage">
        <p className="manifesto-text">
          <span className="sr-only">{MANIFESTO}</span>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" className={MANIFESTO_GLOW.includes(w) ? 'glow-word' : undefined} style={{ '--i': i }}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
