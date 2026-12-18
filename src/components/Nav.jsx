import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { NAV_LINKS } from '../content.js'

export default function Nav() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <a className="btn solid small" href="#book">Get a free plan</a>
        </div>
      </header>
      {/* Always-visible call to action on phones */}
      <a className="mobile-cta" href="#book">Get your free agent plan <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
    </>
  )
}
