import Logo from './Logo.jsx'
import { NAV_LINKS } from '../content.js'

export default function Footer() {
  return (
    <footer className="band footer-bar">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>AI agents as a service. We build them, run them and keep them sharp, so your business never misses a customer.</p>
        </div>
        <nav aria-label="Footer">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#book">Contact</a>
        </nav>
        <span>© {new Date().getFullYear()} joinvoxbot.com</span>
      </div>
    </footer>
  )
}
