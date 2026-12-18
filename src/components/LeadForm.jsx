import { useState } from 'react'
import Icon from './Icon.jsx'
import { FORM_ENDPOINT, CONTACT_EMAIL, AGENTS } from '../content.js'

const BUSINESS_TYPES = ['Real estate', 'Property management', 'Clinic or dental', 'Gym or studio', 'E-commerce', 'Home services', 'Agency or consultancy', 'Other']
const EMPTY = { name: '', email: '', phone: '', business: '', jobs: [], message: '' }

function toEmailBody(form) {
  return [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone / WhatsApp: ${form.phone}`,
    `Business type: ${form.business}`,
    `Wants help with: ${form.jobs.join(', ') || 'Not sure yet'}`,
    '',
    form.message,
  ].join('\n')
}

export default function LeadForm() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (key, value) => setForm({ ...form, [key]: value })
  const toggleJob = (job) =>
    set('jobs', form.jobs.includes(job) ? form.jobs.filter((j) => j !== job) : [...form.jobs, job])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!FORM_ENDPOINT) {
      // No form backend configured yet: hand off to the visitor's email app.
      const subject = encodeURIComponent(`Vox agent enquiry from ${form.name}`)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(toEmailBody(form))}`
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
      setForm(EMPTY)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section className="band cta" id="book">
      <div className="wrap cta-inner">
        <div className="cta-copy">
          <h2>Get your free agent plan.</h2>
          <p>Tell us about your business. We'll come back within one working day with what a Vox agent would handle for you, how it would work, and what it would take to go live.</p>
          <ul>
            <li><Icon name="check" size={18} strokeWidth={2.6} />Free, no commitment</li>
            <li><Icon name="check" size={18} strokeWidth={2.6} />A real person replies, not a bot</li>
            <li><Icon name="check" size={18} strokeWidth={2.6} />Live in days if you go ahead</li>
          </ul>
        </div>

        {status === 'sent' ? (
          <div className="form-card form-done" role="status">
            <h3>Thanks, {form.name || 'we got it'}.</h3>
            <p>{FORM_ENDPOINT ? "We'll be in touch within one working day." : 'Your email app should have opened with your details. Hit send and we’ll be in touch within one working day.'}</p>
          </div>
        ) : (
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="lead-name">Your name<input id="lead-name" required value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" /></label>
              <label htmlFor="lead-email">Work email<input id="lead-email" type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" /></label>
            </div>
            <div className="form-row">
              <label htmlFor="lead-phone">WhatsApp or phone<input id="lead-phone" type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
              <label htmlFor="lead-business">Business type
                <select id="lead-business" required value={form.business} onChange={(e) => set('business', e.target.value)}>
                  <option value="" disabled>Choose one</option>
                  {BUSINESS_TYPES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>
            <fieldset>
              <legend>What should Vox handle?</legend>
              <div className="chips">
                {AGENTS.map((a) => (
                  <button type="button" key={a.name} id={`lead-job-${a.icon}`} className={form.jobs.includes(a.name) ? 'on' : ''} aria-pressed={form.jobs.includes(a.name)} onClick={() => toggleJob(a.name)}>
                    {a.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <label htmlFor="lead-message">Anything else? <span className="opt">(optional)</span>
              <textarea id="lead-message" rows="3" value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="e.g. We get ~200 WhatsApp enquiries a month and reply too slowly at night" />
            </label>
            <button className="btn solid" type="submit" id="lead-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Get my free agent plan'} <Icon name="arrow" size={18} strokeWidth={2.4} />
            </button>
            {status === 'error' && <p className="form-error" role="alert">Something went wrong sending that. Please email us at {CONTACT_EMAIL}.</p>}
          </form>
        )}
      </div>
    </section>
  )
}
