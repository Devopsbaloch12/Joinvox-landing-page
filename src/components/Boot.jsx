import { useEffect, useState } from 'react'
import { BOOT_LINES } from '../content.js'
import { plate, plateStyle } from './Reactor.jsx'

const PLATES = Array.from({ length: 8 }, (_, i) => i * 45)

const BOOT_MS = 1500
const SEEN_KEY = 'vox-booted'

// Full-screen suit-up sequence: armour plates snap around the core, shown once per browser session. Click to skip.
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
      <svg className="boot-suit" viewBox="-100 -100 200 200">
        {PLATES.map((deg, i) => (
          <path key={deg} d={plate(62, 90, deg + 3, deg + 42)} className="boot-plate" style={plateStyle(deg + 22, i, 80)} />
        ))}
        <circle r="52" className="boot-ring" />
        <circle r="38" className="boot-core" />
      </svg>
      <ol className="boot-lines">
        {BOOT_LINES.map((line, i) => <li key={line} style={{ '--i': i }}>{line}</li>)}
      </ol>
      <div className="boot-bar"><span /></div>
    </div>
  )
}
