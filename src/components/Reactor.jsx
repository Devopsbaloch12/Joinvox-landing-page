import { REACTOR_LINKS } from '../content.js'

const TICKS = Array.from({ length: 120 }, (_, i) => i * 3)
const toXY = (deg, r) => {
  const a = (deg * Math.PI) / 180
  return [Math.cos(a) * r, Math.sin(a) * r]
}

// The arc of a ring between two angles, as an SVG path.
const arc = (r, from, to) => {
  const [x1, y1] = toXY(from, r)
  const [x2, y2] = toXY(to, r)
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

// Jarvis-style reactor: rotating rings, a radar sweep, a talking core and linked apps around it.
// Each layer moves a different amount with the mouse (--mx / --my, set by the hero) for depth.
export default function Reactor() {
  return (
    <svg className="reactor" viewBox="-440 -440 880 880" aria-hidden="true">
      <defs>
        <radialGradient id="core" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#e6fbff" /><stop offset=".35" stopColor="#5ce1ff" />
          <stop offset=".8" stopColor="#0a6f86" /><stop offset="1" stopColor="#042531" />
        </radialGradient>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5ce1ff" stopOpacity="0" /><stop offset="1" stopColor="#5ce1ff" stopOpacity=".45" />
        </linearGradient>
      </defs>

      <g className="layer l1">
        <circle r="300" className="ring faint" />
        <g className="spin slow">
          {TICKS.map((deg) => {
            const long = deg % 30 === 0
            const [x1, y1] = toXY(deg, 282)
            const [x2, y2] = toXY(deg, long ? 262 : 272)
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} className={long ? 'tick long' : 'tick'} />
          })}
        </g>
      </g>

      <g className="layer l2">
        <g className="spin rev"><circle r="240" className="ring dashed" /></g>
        <g className="spin mid">
          <path d={arc(214, 0, 70)} className="arc" /><path d={arc(214, 120, 165)} className="arc" />
          <path d={arc(214, 210, 300)} className="arc amber" />
        </g>
        <g className="spin sweep-spin"><path d="M0 0 L214 0 A214 214 0 0 1 163.9 137.6 Z" fill="url(#sweep)" /></g>
      </g>

      <g className="layer l3">
        <circle r="168" className="ring solid" />
        <g className="spin fast"><circle r="140" className="ring segmented" /></g>
        <circle r="104" fill="url(#core)" className="core" />
        <g className="bars">
          {[-48, -32, -16, 0, 16, 32, 48].map((x, i) => (
            <rect key={x} x={x - 4.5} y="-30" width="9" height="60" rx="4.5" style={{ '--b': i }} />
          ))}
        </g>
      </g>

      <g className="links">
        {REACTOR_LINKS.map((name, i) => {
          const deg = -150 + i * 60
          const [x1, y1] = toXY(deg, 306)
          const [x2, y2] = toXY(deg, 350)
          const right = x2 >= 0
          const x3 = x2 + (right ? 34 : -34)
          return (
            <g key={name} className="link" style={{ '--i': i }}>
              <polyline points={`${x1},${y1} ${x2},${y2} ${x3},${y2}`} />
              <circle cx={x1} cy={y1} r="4" />
              <text x={x3 + (right ? 8 : -8)} y={y2 - 6} textAnchor={right ? 'start' : 'end'}>{name.toUpperCase()}</text>
              <text x={x3 + (right ? 8 : -8)} y={y2 + 14} textAnchor={right ? 'start' : 'end'} className="sub">LINKED</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
