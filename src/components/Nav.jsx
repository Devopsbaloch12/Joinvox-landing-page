import Brand from './Brand.jsx'
import { NAV_LINKS } from '../content.js'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main">
          {NAV_LINKS.map((l, i) => (
            <a key={l.href} href={l.href}><span>{String(i + 1).padStart(2, '0')}</span>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn-solid btn-sm" href="#waitlist">Request access</a>
      </div>
    </header>
  )
}
