import VoxBot from './VoxBot.jsx'
import Icon from './Icon.jsx'
import { BOOKING_URL } from '../content.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="pill">Agents as a Service</p>
        <h1>Meet Vox. Your AI teammate that never clocks out.</h1>
        <p className="lead">
          Vox replies to your customers, chases your leads, books appointments and clears your inbox
          on WhatsApp, email and your website, day and night. We build it, train it on your business
          and run it for you.
        </p>
        <div className="row">
          <a className="btn glow" href={BOOKING_URL}>Get your free agent plan <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
          <a className="btn ghost" href="#roi">Calculate your ROI</a>
        </div>
        <ul className="ticks">
          <li><Icon name="check" size={18} strokeWidth={2.6} />Built for your business, not a template</li>
          <li><Icon name="check" size={18} strokeWidth={2.6} />Hands off to your team when it matters</li>
          <li><Icon name="check" size={18} strokeWidth={2.6} />Live in days, <a href="#demo">see it work</a></li>
        </ul>
      </div>

      <div className="hero-scene">
        <div className="bubble b1"><span><Icon name="check" size={14} strokeWidth={3} /></span>Trial booked for Thu 7pm</div>
        <div className="bubble b2"><span><Icon name="mail" size={14} strokeWidth={2.6} /></span>51 emails handled overnight</div>
        <div className="bubble b3"><span><Icon name="chat" size={14} strokeWidth={2.6} /></span>New WhatsApp lead replied</div>
        <VoxBot />
      </div>
    </section>
  )
}
