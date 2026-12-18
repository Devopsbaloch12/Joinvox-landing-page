import Icon from './Icon.jsx'
import BotFace from './BotFace.jsx'
import { BOOKING_URL } from '../content.js'

// A short call-to-action strip placed between sections.
export default function CtaBanner({ title, text, button = 'Book a free call' }) {
  return (
    <div className="cta-banner-wrap">
      <div className="wrap cta-banner">
        <BotFace size={52} />
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        <a className="btn glow" href={BOOKING_URL}>{button} <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
      </div>
    </div>
  )
}
