import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { BOOKING_URL, NAV_LINKS } from '../content.js'

export default function Footer() {
  return (
    <footer>
      <section className="band cta" id="book">
        <div className="wrap cta-inner">
          <h2>Stop losing customers to slow replies.</h2>
          <div className="cta-box">
            <p>Book a free 20 minute call. Tell us the job you want off your plate, and we'll show you how a Vox agent would handle it.</p>
            <a className="btn solid" href={BOOKING_URL}>Book a free call <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
          </div>
        </div>
      </section>
      <div className="band footer-bar">
        <div className="wrap footer-inner">
          <Logo />
          <nav aria-label="Footer">
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <span>© {new Date().getFullYear()} joinvoxbot.com · AI agents as a service</span>
        </div>
      </div>
    </footer>
  )
}
