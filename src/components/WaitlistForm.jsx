import { useState } from 'react'
import Icon from './Icon.jsx'
import { FORM_ENDPOINT, CONTACT_EMAIL } from '../content.js'

const EMPTY = { email: '', name: '', firstTask: '' }

// Early-access sign-up. compact: email only (hero); otherwise also name and first task.
export default function WaitlistForm({ compact = false, idPrefix }) {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const set = (key, value) => setForm({ ...form, [key]: value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!FORM_ENDPOINT) {
      // No form backend configured yet: hand off to the visitor's email app.
      const body = [`Email: ${form.email}`, `Name: ${form.name}`, `First thing I'd ask Vox: ${form.firstTask}`].join('\n')
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Vox waitlist')}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`)
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p className="waitlist-done" role="status">
        <Icon name="check" size={18} strokeWidth={2.6} />
        {FORM_ENDPOINT ? "You're on the list. We'll email you when your invite is ready." : 'Your email app should have opened. Hit send and you’re on the list.'}
      </p>
    )
  }

  return (
    <form className={compact ? 'waitlist waitlist-compact' : 'waitlist'} onSubmit={handleSubmit}>
      {!compact && (
        <label htmlFor={`${idPrefix}-name`}>Name
          <input id={`${idPrefix}-name`} value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
        </label>
      )}
      <label htmlFor={`${idPrefix}-email`} className={compact ? 'sr-only-label' : undefined}>
        <span className={compact ? 'sr-only' : undefined}>Email</span>
        <input id={`${idPrefix}-email`} type="email" required placeholder="Enter your email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
      </label>
      {!compact && (
        <label htmlFor={`${idPrefix}-task`}><span>First thing you'd ask Vox <span className="opt">(optional)</span></span>
          <input id={`${idPrefix}-task`} placeholder="e.g. Clear my inbox every morning" value={form.firstTask} onChange={(e) => set('firstTask', e.target.value)} />
        </label>
      )}
      <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Transmitting…' : 'Request access'} <Icon name="arrow" size={18} strokeWidth={2.4} />
      </button>
      {status === 'error' && <p className="form-error" role="alert">That didn't go through. Email {CONTACT_EMAIL} and we'll add you.</p>}
    </form>
  )
}
