import Icon from './Icon.jsx'
import BotFace from './BotFace.jsx'
import { AGENTS } from '../content.js'

export default function Agents() {
  return (
    <section className="band" id="agents">
      <div className="wrap">
        <div className="section-head">
          <h2>Pick the job. We'll build the agent.</h2>
          <p className="lead">Each agent is trained on your business: your prices, your policies, your tone. Start with one, add more when you're ready.</p>
        </div>
        <div className="agents bento">
          {AGENTS.map((a, i) => (
            <article key={a.name} className={`agent${i === 0 ? ' featured' : ''}`}>
              <span className="agent-ic"><Icon name={a.icon} size={26} /></span>
              <h3>{a.name}</h3>
              <p>{a.pitch}</p>
              {i === 0 && (
                <div className="mini-chat" aria-hidden="true">
                  <p className="msg them">Hi, what does a website redesign cost?</p>
                  <p className="msg vox"><BotFace size={20} />Projects start at $3k. What's your deadline? I can book you a call with our lead today.</p>
                  <p className="msg them">Friday 2pm works.</p>
                  <p className="msg vox"><BotFace size={20} />Done. Invite sent to your email, and Sam from our team will join.</p>
                  <p className="mini-done"><Icon name="check" size={14} strokeWidth={3} />Call booked · Lead added to CRM</p>
                </div>
              )}
              <ul>{a.does.map((d) => <li key={d}>{d}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
