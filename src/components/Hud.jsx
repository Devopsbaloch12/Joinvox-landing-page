import { useEffect, useState } from 'react'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now.toLocaleTimeString('en-GB', { hour12: false })
}

// Fixed frame around the screen: corner brackets, a scroll ruler, the current sector and a live clock.
export default function Hud() {
  const time = useClock()
  return (
    <div className="hud" aria-hidden="true">
      <span className="hud-corner tl" /><span className="hud-corner tr" />
      <span className="hud-corner bl" /><span className="hud-corner br" />
      <div className="hud-ruler"><span className="hud-marker" /></div>
      <p className="hud-sector">SECTOR // <b className="hud-sector-name">Core</b></p>
      <p className="hud-clock"><i className="live-dot" />ARMOR ONLINE · {time}</p>
      <p className="hud-scroll">ALT <b className="hud-scroll-pct">000</b>%</p>
    </div>
  )
}
