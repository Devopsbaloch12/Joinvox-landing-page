import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { BOOKING_URL, CINEMATIC_CAPTIONS } from '../content.js'

// Full-bleed "film" moment: the photo slowly pushes in while captions change like subtitles.
export default function Cinematic() {
  const [caption, setCaption] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setCaption((c) => (c + 1) % CINEMATIC_CAPTIONS.length), 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="cinematic" aria-labelledby="cinematic-title">
      <div className="cine-film">
        <img src="/ai-strings.jpeg" alt="A giant robot works the strings above a business team around a table" width="736" height="1102" loading="lazy" />
        <span className="cine-sweep" aria-hidden="true" />
        <p className="cine-caption" aria-live="off" key={caption}>{CINEMATIC_CAPTIONS[caption]}</p>
      </div>
      <div className="cine-copy">
        <h2 id="cinematic-title">AI is already changing who wins the customer.</h2>
        <p className="lead">
          The businesses that answer first, follow up every time and never close are taking the deals.
          Your customers won't wait for office hours. Vox puts that power on your side, under your control.
        </p>
        <ul className="cine-list">
          {CINEMATIC_CAPTIONS.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <a className="btn glow" href={BOOKING_URL}>Put AI on your side <Icon name="arrow" size={18} strokeWidth={2.4} /></a>
      </div>
    </section>
  )
}
