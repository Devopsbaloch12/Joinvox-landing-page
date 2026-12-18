import Logo from './Logo.jsx'
import { NAV_LINKS, BOOKING_URL } from '../content.js'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <a className="btn solid small" href={BOOKING_URL}>Book a call</a>
      </div>
    </header>
  )
}
