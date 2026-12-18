import { useState } from 'react'
import Icon from './Icon.jsx'
import { BOOKING_URL, ROI_DEFAULTS } from '../content.js'
import { estimateRoi } from '../roi.js'

const FIELDS = [
  { key: 'enquiries', label: 'Enquiries per month', min: 20, max: 3000, step: 10, format: (v) => v.toLocaleString() },
  { key: 'missedPct', label: 'Answered late or never', min: 5, max: 80, step: 1, format: (v) => `${v}%`, hint: 'After hours, weekends, busy days' },
  { key: 'closePct', label: 'Your close rate', min: 1, max: 60, step: 1, format: (v) => `${v}%` },
  { key: 'dealValue', label: 'Average sale value', min: 20, max: 20000, step: 10, format: (v) => `$${v.toLocaleString()}` },
  { key: 'hoursPerWeek', label: 'Team hours on repetitive messages & admin', min: 0, max: 80, step: 1, format: (v) => `${v} h/week` },
  { key: 'hourlyCost', label: 'Cost of an hour of staff time', min: 5, max: 150, step: 1, format: (v) => `$${v}` },
  { key: 'recoveredPct', label: 'Missed enquiries Vox wins back', min: 10, max: 90, step: 5, format: (v) => `${v}%`, hint: 'Our assumption. Set it as cautious as you like.' },
]

const money = (n) => `$${Math.round(n).toLocaleString()}`

export default function Roi() {
  const [values, setValues] = useState(ROI_DEFAULTS)
  const r = estimateRoi(values)
  const revenueShare = r.monthly > 0 ? (r.revenue / r.monthly) * 100 : 0

  const update = (key, raw) => setValues({ ...values, [key]: Number(raw) })

  return (
    <section className="band roi-band" id="roi">
      <div className="wrap">
        <div className="section-head">
          <h2>What is a Vox agent worth to your business?</h2>
          <p className="lead">Move the sliders to match your business. The estimate updates as you go, and every assumption is shown, so you can check the maths.</p>
        </div>

        <div className="roi">
          <form className="roi-inputs" onSubmit={(e) => e.preventDefault()}>
            {FIELDS.map((f) => (
              <label key={f.key} htmlFor={`roi-${f.key}`} className="roi-field">
                <span className="roi-label">
                  <span>{f.label}{f.hint && <small>{f.hint}</small>}</span>
                  <b>{f.format(values[f.key])}</b>
                </span>
                <input
                  id={`roi-${f.key}`}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={values[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                  style={{ '--fill': `${((values[f.key] - f.min) / (f.max - f.min)) * 100}%` }}
                />
              </label>
            ))}
            <button type="button" id="roi-reset" className="roi-reset" onClick={() => setValues(ROI_DEFAULTS)}>Reset to example values</button>
          </form>

          <div className="roi-result" aria-live="polite">
            <p className="roi-kicker">Estimated value every month</p>
            <p className="roi-total">{money(r.monthly)}</p>
            <p className="roi-year">That's about <b>{money(r.monthly * 12)}</b> a year.</p>

            <div className="roi-split" aria-hidden="true">
              <span style={{ width: `${revenueShare}%` }} />
            </div>

            <dl className="roi-lines">
              <div>
                <dt><i className="dot sales" />Revenue from leads you'd have lost</dt>
                <dd>{money(r.revenue)}</dd>
              </div>
              <div>
                <dt><i className="dot time" />Staff time handed to Vox</dt>
                <dd>{money(r.timeValue)}</dd>
              </div>
            </dl>

            <ul className="roi-facts">
              <li><b>{Math.round(r.recovered).toLocaleString()}</b> enquiries answered that would have gone cold</li>
              <li><b>{r.extraSales.toFixed(1)}</b> extra sales a month</li>
              <li><b>{Math.round(r.hoursBack)}</b> hours back for your team every month</li>
            </ul>

            <a className="btn glow" href={BOOKING_URL}>Get your exact numbers on a call <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
            <p className="roi-note">An estimate, not a promise. Real results depend on your market, your offer and your follow-up.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
