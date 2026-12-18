import { useState } from 'react'
import Icon from './Icon.jsx'
import BotFace from './BotFace.jsx'
import { USE_CASES, BOOKING_URL } from '../content.js'

export default function UseCases() {
  const [activeId, setActiveId] = useState(USE_CASES[0].id)
  const uc = USE_CASES.find((u) => u.id === activeId)

  return (
    <section className="band" id="use-cases">
      <div className="wrap">
        <div className="section-head">
          <h2>Built around how your industry actually works.</h2>
          <p className="lead">Pick your industry to see what a Vox agent would take off your plate from day one.</p>
        </div>

        <div className="uc">
          <div className="uc-tabs" role="tablist" aria-label="Industries">
            {USE_CASES.map((u) => (
              <button
                key={u.id}
                id={`uc-tab-${u.id}`}
                role="tab"
                aria-selected={u.id === activeId}
                className={u.id === activeId ? 'on' : ''}
                onClick={() => setActiveId(u.id)}
              >
                {u.name}
                <Icon name="arrow" size={16} strokeWidth={2.4} />
              </button>
            ))}
          </div>

          <div className="uc-panel" role="tabpanel" aria-labelledby={`uc-tab-${uc.id}`} key={uc.id}>
            <h3>{uc.headline}</h3>
            <ul className="uc-list">
              {uc.handles.map((h) => (
                <li key={h}><span><Icon name="check" size={14} strokeWidth={3} /></span>{h}</li>
              ))}
            </ul>
            <div className="uc-chat">
              <p className="msg them">{uc.example.them}</p>
              <p className="msg vox"><BotFace size={22} />{uc.example.vox}</p>
            </div>
            <a className="btn solid" href={BOOKING_URL}>Get a Vox agent for {uc.name.toLowerCase()} <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
