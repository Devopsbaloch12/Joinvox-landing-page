import { useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { DEMOS } from '../content.js'
import { useTypewriter } from '../useTypewriter.js'

const MS_PER_CHAR = 18

// Console view of one request: voice input types out, then the execution log, then Vox's reply.
function Console({ demo }) {
  const typed = useTypewriter(demo.said, MS_PER_CHAR)
  const done = typed.length === demo.said.length
  return (
    <div className="console">
      <div className="panel console-input" data-label="VOICE INPUT // CH-01">
        <div className="wave" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} style={{ '--b': i }} />)}</div>
        <p className="console-said">&gt; {typed}<span className={done ? 'caret off' : 'caret'} /></p>
      </div>
      <div className="panel console-log" data-label="EXECUTION LOG // MCP">
        <ol>
          {done && demo.calls.map((c, i) => (
            <li key={i} style={{ animationDelay: `${0.15 + i * 0.35}s` }}>
              <time>[00:0{i}.{(i * 37 + 12) % 100}]</time>
              <code><b>{c.server}</b>.{c.tool}</code>
              <span>{c.detail}</span>
              <em>OK</em>
            </li>
          ))}
        </ol>
      </div>
      <div className="panel console-reply" data-label="VOX // RESPONSE">
        {done && <p style={{ animationDelay: `${0.3 + demo.calls.length * 0.35}s` }}>{demo.reply}</p>}
      </div>
    </div>
  )
}

export default function Commands() {
  const [activeId, setActiveId] = useState(DEMOS[0].id)
  const demo = DEMOS.find((d) => d.id === activeId)

  return (
    <section className="section" id="commands" data-sector="Demo">
      <div className="wrap">
        <SectionHead code="02" label="Live demo" title={<>One sentence. <em>Many apps.</em></>} lead="Pick a request. Watch Vox hear it, use your apps over MCP and report back. Illustrative examples." />
        <div className="tabs reveal" role="tablist" aria-label="Example requests">
          {DEMOS.map((d) => (
            <button key={d.id} id={`cmd-tab-${d.id}`} role="tab" aria-selected={d.id === activeId}
              className={d.id === activeId ? 'on' : ''} onClick={() => setActiveId(d.id)}>
              {d.tab}
            </button>
          ))}
        </div>
        <div role="tabpanel" aria-labelledby={`cmd-tab-${demo.id}`} className="reveal">
          <Console key={demo.id} demo={demo} />
        </div>
      </div>
    </section>
  )
}
