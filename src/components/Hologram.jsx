import { useEffect, useRef, useState } from 'react'
import Reactor from './Reactor.jsx'

// The 3D holographic core in the hero. three.js loads after the page; until then (or without WebGL)
// the SVG reactor stands in. The scene pauses when off screen or in a background tab.
export default function Hologram() {
  const box = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let disposed = false
    let cleanup = null
    import('../hologramScene.js')
      .then(({ startHologram }) => {
        if (disposed || !box.current) return
        cleanup = startHologram(box.current, () => setReady(true))
      })
      .catch(() => {}) // Network error loading three.js: keep the SVG reactor.
    return () => { disposed = true; cleanup?.() }
  }, [])

  return (
    <div className={`holo${ready ? ' is-ready' : ''}`} ref={box}>
      {/* Removed once the 3D scene is up, so its SVG animations stop running behind the canvas. */}
      {!ready && <div className="holo-poster"><Reactor /></div>}
    </div>
  )
}
