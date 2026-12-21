import { STATEMENT, STATEMENT_GLOW } from '../content.js'

// A pinned statement whose words light up one by one as you scroll through it.
export default function Statement() {
  const words = STATEMENT.split(' ')
  return (
    <section className="statement" data-sector="Mission" style={{ '--n': words.length }}>
      <div className="statement-stage">
        <p className="statement-text">
          <span className="sr-only">{STATEMENT}</span>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" className={STATEMENT_GLOW.includes(w) ? 'hl' : undefined} style={{ '--i': i }}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
