import { useState } from 'react'
import Icon from './Icon.jsx'
import BotFace from './BotFace.jsx'
import { DEMOS } from '../content.js'

// Shows a Vox agent at work: the conversation on a phone, and what the agent did beside it.
export default function LiveDemo() {
  const [activeId, setActiveId] = useState(DEMOS[0].id)
  const demo = DEMOS.find((d) => d.id === activeId)

  return (
    <section className="band demo-band" id="demo">
      <div className="wrap section-head">
        <h2>Watch Vox work.</h2>
        <p className="lead">Pick a job. See the conversation, and everything Vox did behind the scenes.</p>
      </div>

      <div className="demo">
        <div className="demo-tabs" role="tablist" aria-label="Choose an agent to see it work">
          {DEMOS.map((d) => (
            <button
              key={d.id}
              id={`demo-tab-${d.id}`}
              role="tab"
              aria-selected={d.id === activeId}
              className={d.id === activeId ? 'on' : ''}
              onClick={() => setActiveId(d.id)}
            >
              {d.tab}
            </button>
          ))}
        </div>

        <div className="demo-body" role="tabpanel" aria-labelledby={`demo-tab-${demo.id}`}>
          <div className="phone">
            <div className="screen">
              <div className="chat-bar">
                <span className="chat-ava" aria-hidden="true"><BotFace size={30} /></span>
                <div>
                  <b>{demo.business}</b>
                  <small>{demo.channel} · Vox agent</small>
                </div>
              </div>
              {/* key forces a fresh render so the messages animate in for each tab */}
              <div className="msgs" key={demo.id}>
                {demo.messages.map((m, i) => (
                  <div key={i} className={`msg ${m.from}`} style={{ animationDelay: `${i * 0.18}s` }}>
                    {m.text}
                    <time>{m.time}</time>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="actions" key={`a-${demo.id}`}>
            <b>What Vox did</b>
            <ul>
              {demo.actions.map((a, i) => (
                <li key={a} style={{ animationDelay: `${0.3 + i * 0.2}s` }}>
                  <span><Icon name="check" size={14} strokeWidth={3} /></span>{a}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="demo-note">Example conversations with fictional businesses</p>
      </div>
    </section>
  )
}
