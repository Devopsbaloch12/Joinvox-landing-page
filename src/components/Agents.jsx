import Icon from './Icon.jsx'
import { AGENTS } from '../content.js'

export default function Agents() {
  return (
    <section className="band" id="agents">
      <div className="wrap">
        <div className="section-head">
          <h2>Pick the job. We'll build the agent.</h2>
          <p className="lead">Each agent is trained on your business: your prices, your policies, your tone. Start with one, add more when you're ready.</p>
        </div>
        <div className="agents">
          {AGENTS.map((a, i) => (
            <article key={a.name} className={`agent${i === 0 ? ' featured' : ''}`}>
              <span className="agent-ic"><Icon name={a.icon} size={26} /></span>
              <h3>{a.name}</h3>
              <p>{a.pitch}</p>
              <ul>{a.does.map((d) => <li key={d}>{d}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
