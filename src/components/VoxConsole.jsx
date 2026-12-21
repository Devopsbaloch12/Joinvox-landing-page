import { useState } from 'react'
import Icon from './Icon.jsx'
import { canListen } from '../useVox.js'
import { useTypewriter } from '../useTypewriter.js'

const STATUS = { idle: canListen ? 'Tap to talk' : 'Type a command', listening: 'Listening…', thinking: 'Processing…', speaking: 'Vox is speaking' }

// Talk to Vox: a mic button (or a text box), what Vox heard, the tool calls it made and its spoken reply.
// vox: the state from useVox(), owned by the parent so other parts of the section can ask Vox too.
// suggestions: example requests shown as chips.
export default function VoxConsole({ vox, label, suggestions, idPrefix }) {
  const { status, heard, result, ask, listen } = vox
  const [typed, setTyped] = useState('')
  const reply = useTypewriter(result ? result.reply : '', 24)

  const submit = (e) => {
    e.preventDefault()
    ask(typed)
    setTyped('')
  }

  return (
    <div className={`panel vox-console is-${status}`} data-label={label}>
      <div className="vc-top">
        {canListen && (
          <button type="button" className="vc-mic" onClick={listen} aria-label={status === 'listening' ? 'Stop listening' : 'Talk to Vox'}>
            <span className="vc-mic-core"><Icon name="mic" size={26} strokeWidth={2} /></span>
            <span className="vc-ring r1" /><span className="vc-ring r2" />
          </button>
        )}
        <div className="vc-status">
          <b>{STATUS[status]}</b>
          <div className="vc-wave" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--b': i }} />)}</div>
        </div>
      </div>

      <p className="vc-heard" aria-live="polite">{heard ? <>&gt; {heard}</> : <span>&gt; say something like “{suggestions[0]}”</span>}</p>

      {result && result.calls.length > 0 && (
        <ol className="vc-log">
          {result.calls.map((c, i) => (
            <li key={`${result.id}-${i}`} style={{ animationDelay: `${i * 0.25}s` }}>
              <code><b>{c.server}</b>.{c.tool}</code><span>{c.detail}</span><em>OK</em>
            </li>
          ))}
        </ol>
      )}
      {result && <p className="vc-reply" aria-live="polite">{reply}</p>}

      <form className="vc-form" onSubmit={submit}>
        <label className="sr-only" htmlFor={`${idPrefix}-ask`}>Ask Vox</label>
        <input id={`${idPrefix}-ask`} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={canListen ? 'or type a command' : 'Type a command for Vox'} autoComplete="off" />
        <button type="submit" aria-label="Send"><Icon name="arrow" size={16} strokeWidth={2.4} /></button>
      </form>
      <div className="vc-chips">
        {suggestions.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}
      </div>
      <p className="vc-note">Demo answers are scripted. Voice runs on your browser’s speech service.</p>
    </div>
  )
}
