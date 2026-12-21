import Brand from './Brand.jsx'
import { NAV_LINKS } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Brand />
        <nav aria-label="Footer">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#waitlist">Request access</a>
        </nav>
        <span>© {new Date().getFullYear()} JOINVOXBOT.COM · BUILT BY ARBAZ BALOCH</span>
      </div>
    </footer>
  )
}
