import { REACTOR_LINKS } from '../content.js'

const toXY = (deg, r) => {
  const a = (deg * Math.PI) / 180
  return [Math.cos(a) * r, Math.sin(a) * r]
}
const f = (n) => n.toFixed(1)

// The arc of a ring between two angles, as an SVG path.
const arc = (r, from, to) => {
  const [x1, y1] = toXY(from, r)
  const [x2, y2] = toXY(to, r)
  return `M${f(x1)} ${f(y1)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}`
}

// One curved armour plate: the band between two radii, between two angles.
export const plate = (rIn, rOut, from, to) => {
  const [a, b] = toXY(from, rOut)
  const [c, d] = toXY(to, rOut)
  const [e, g] = toXY(to, rIn)
  const [h, k] = toXY(from, rIn)
  return `M${f(a)} ${f(b)} A${rOut} ${rOut} 0 0 1 ${f(c)} ${f(d)} L${f(e)} ${f(g)} A${rIn} ${rIn} 0 0 0 ${f(h)} ${f(k)} Z`
}

// Direction a plate flies in from during the suit-up animation.
export const plateStyle = (deg, i, dist) => {
  const [dx, dy] = toXY(deg, dist)
  return { '--i': i, '--dx': `${f(dx)}px`, '--dy': `${f(dy)}px` }
}

const PLATES = Array.from({ length: 12 }, (_, i) => i * 30)
const COILS = Array.from({ length: 10 }, (_, i) => i * 36)
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)

// Armour core: red and gold plates that snap into place around a glowing core that talks.
// Each layer moves a different amount with the mouse (--mx / --my, set by the hero) for depth.
export default function Reactor() {
  return (
    <svg className="reactor" viewBox="-440 -440 880 880" aria-hidden="true">
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" /><stop offset=".45" stopColor="#d9f7ff" />
          <stop offset=".75" stopColor="#7fdcff" /><stop offset="1" stopColor="#1a6f92" />
        </radialGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#7fdcff" stopOpacity=".55" /><stop offset=".5" stopColor="#7fdcff" stopOpacity=".12" /><stop offset="1" stopColor="#7fdcff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4a3d" /><stop offset=".45" stopColor="#b3121d" /><stop offset="1" stopColor="#4a070c" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe3a0" /><stop offset=".5" stopColor="#e9a93a" /><stop offset="1" stopColor="#8a5a17" />
        </linearGradient>
      </defs>

      <g className="layer l1">
        <g className="spin slow">
          {PLATES.map((deg, i) => (
            <g key={deg} className="plate" style={plateStyle(deg + 13, i, 140)}>
              <path d={plate(252, 304, deg + 2, deg + 26)} />
              <path d={arc(296, deg + 5, deg + 23)} className="plate-seam" />
            </g>
          ))}
        </g>
      </g>

      <g className="layer l2">
        <circle r="236" className="ring gold" />
        <g className="spin rev">
          {TICKS.map((deg) => {
            const long = deg % 30 === 0
            const [x1, y1] = toXY(deg, 228)
            const [x2, y2] = toXY(deg, long ? 210 : 220)
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} className={long ? 'tick long' : 'tick'} />
          })}
        </g>
        <g className="spin mid">
          <path d={arc(192, 0, 80)} className="arc" /><path d={arc(192, 130, 170)} className="arc" />
          <path d={arc(192, 215, 310)} className="arc gold" />
        </g>
      </g>

      <g className="layer l3">
        <circle r="160" className="core-housing" />
        <circle r="160" className="ring gold thick" />
        <g className="spin fast">
          {COILS.map((deg) => (
            <path key={deg} d={plate(112, 146, deg + 4, deg + 30)} className="coil" />
          ))}
        </g>
        <circle r="230" className="core-glow" />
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
          const [x1, y1] = toXY(deg, 310)
          const [x2, y2] = toXY(deg, 352)
          const right = x2 >= 0
          const x3 = x2 + (right ? 30 : -30)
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
