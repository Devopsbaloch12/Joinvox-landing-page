import { useEffect, useState } from 'react'
import { BOOT_LINES } from '../content.js'

const BOOT_MS = 2300
const SEEN_KEY = 'vox-booted'

// Full-screen boot sequence, shown once per browser session. Click to skip.
export default function Boot() {
  const [phase, setPhase] = useState(() => {
    const skip = sessionStorage.getItem(SEEN_KEY) || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return skip ? 'done' : 'booting'
  })

  useEffect(() => {
    if (phase === 'done') { document.documentElement.classList.add('booted'); return undefined }
    if (phase === 'booting') {
      const id = setTimeout(() => setPhase('leaving'), BOOT_MS)
      return () => clearTimeout(id)
    }
    // leaving: let the fade-out play, then unmount and start the page animations.
    sessionStorage.setItem(SEEN_KEY, '1')
    document.documentElement.classList.add('booted')
    const id = setTimeout(() => setPhase('done'), 500)
    return () => clearTimeout(id)
  }, [phase])

  if (phase === 'done') return null
  return (
    <div className={`boot${phase === 'leaving' ? ' leaving' : ''}`} onClick={() => setPhase('leaving')} aria-hidden="true">
      <svg className="boot-rings" viewBox="-100 -100 200 200">
        <circle r="90" className="b1" /><circle r="72" className="b2" /><circle r="54" className="b3" />
      </svg>
      <ol className="boot-lines">
        {BOOT_LINES.map((line, i) => <li key={line} style={{ '--i': i }}>{line}</li>)}
      </ol>
      <div className="boot-bar"><span /></div>
    </div>
  )
}
