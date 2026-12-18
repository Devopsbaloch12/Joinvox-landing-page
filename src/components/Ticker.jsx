import Icon from './Icon.jsx'
import { TICKER } from '../content.js'

// Endless strip of example actions. The list is rendered twice so the loop is seamless.
export default function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="ticker" aria-label="Examples of what Vox agents do">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i} aria-hidden={i >= TICKER.length}>
            <Icon name="check" size={16} strokeWidth={3} />{t}
          </span>
        ))}
      </div>
    </div>
  )
}
