import Icon from './Icon.jsx'
import { FOUNDER, CURRENT_VENTURE, EXPERIENCE } from '../content.js'

// "Meet the developer behind Vox": who built it, what he leads now, and where he has shipped before.
export default function Founder() {
  return (
    <section className="band founder-band" id="founder">
      <div className="wrap">
        <div className="founder">
          <figure className="founder-photo">
            <img src={FOUNDER.photo} alt={`${FOUNDER.name}, ${FOUNDER.role}`} width="736" height="736" loading="lazy" />
          </figure>
          <div className="founder-copy">
            <p className="pill">Meet the developer behind Vox</p>
            <h2>{FOUNDER.name}</h2>
            <p className="founder-role">{FOUNDER.role}</p>
            {FOUNDER.bio.map((p) => <p key={p} className="lead">{p}</p>)}
            <dl className="founder-facts">
              {FOUNDER.facts.map((f) => (
                <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        <article className="venture">
          <div className="venture-copy">
            <p className="venture-tag"><span className="live-dot" />Now</p>
            <h3>{CURRENT_VENTURE.title}</h3>
            <p>{CURRENT_VENTURE.text}</p>
            <ul className="venture-modules">
              {CURRENT_VENTURE.modules.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
          <div className="browser">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>Bytdesk HR · Analytics</span></div>
            <img src={CURRENT_VENTURE.screenshot} alt={CURRENT_VENTURE.screenshotAlt} width="1800" height="1125" loading="lazy" />
          </div>
        </article>

        <h3 className="work-title">Products he has built and worked on</h3>
        <div className="work">
          {EXPERIENCE.map((w) => (
            <a key={w.name} className={`work-card${w.image ? '' : ' no-shot'}`} href={w.url} target="_blank" rel="noopener noreferrer">
              <div className="work-shot">
                {w.image
                  ? <img src={w.image} alt={`${w.name} website`} width="1200" height="583" loading="lazy" />
                  : <span className="work-text-logo">{w.name}<small>Frontier model project</small></span>}
              </div>
              <div className="work-info">
                <h4>{w.name}</h4>
                <p>{w.text}</p>
                <span className="work-link">{w.domain} <Icon name="arrow" size={14} strokeWidth={2.6} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
