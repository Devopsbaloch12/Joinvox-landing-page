import { useEffect, useRef } from 'react'
import BotFace from './BotFace.jsx'
import { CONNECTIONS, NETWORK_POINTS } from '../content.js'

const WIRE_COUNT = 320
const PULSE_COUNT = 36
const PARTICLE_COUNT = 110

// Small seeded random so the wire pattern looks the same on every visit.
function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Each wire is a wobbly cubic curve from the core out to a node on the ring.
// Points are stored as fractions of the radius so the drawing scales with the canvas.
function buildWires() {
  const rand = seededRandom(7)
  return Array.from({ length: WIRE_COUNT }, (_, i) => {
    const angle = (i / WIRE_COUNT) * Math.PI * 2 + rand() * 0.04
    const end = 0.9 + rand() * 0.08
    const swirl = (rand() - 0.5) * 1.6
    const c1 = { r: 0.25 + rand() * 0.25, a: angle + swirl }
    const c2 = { r: 0.55 + rand() * 0.25, a: angle - swirl * 0.6 }
    return {
      angle,
      points: [
        { x: (rand() - 0.5) * 0.06, y: (rand() - 0.5) * 0.06 },
        { x: Math.cos(c1.a) * c1.r, y: Math.sin(c1.a) * c1.r },
        { x: Math.cos(c2.a) * c2.r, y: Math.sin(c2.a) * c2.r },
        { x: Math.cos(angle) * end, y: Math.sin(angle) * end },
      ],
    }
  })
}

function pointOnCurve([p0, p1, p2, p3], t) {
  const u = 1 - t
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y }
}

export default function Network() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const wires = buildWires()
    const rand = seededRandom(42)
    const pulses = Array.from({ length: PULSE_COUNT }, () => ({ wire: Math.floor(rand() * WIRE_COUNT), t: rand(), speed: 0.003 + rand() * 0.004 }))
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({ x: rand() * 2 - 1, y: rand() * 2 - 1, v: 0.0004 + rand() * 0.0008, s: rand() }))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let size = 0
    let staticLayer = null
    let frameId = 0
    let visible = true

    // Wires and nodes never change, so draw them once to an offscreen canvas.
    function drawStatic() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = canvas.clientWidth
      canvas.width = canvas.height = size * dpr
      staticLayer = document.createElement('canvas')
      staticLayer.width = staticLayer.height = size * dpr
      const g = staticLayer.getContext('2d')
      g.scale(dpr, dpr)
      const R = size * 0.46
      const cx = size / 2

      const glow = g.createRadialGradient(cx, cx, 0, cx, cx, R * 1.05)
      glow.addColorStop(0, 'rgba(92,225,255,0.38)')
      glow.addColorStop(0.6, 'rgba(92,225,255,0.12)')
      glow.addColorStop(1, 'rgba(92,225,255,0)')
      g.fillStyle = glow
      g.fillRect(0, 0, size, size)

      g.globalCompositeOperation = 'lighter'
      g.lineWidth = Math.max(0.6, size / 1100)
      for (const w of wires) {
        const [p0, p1, p2, p3] = w.points.map((p) => ({ x: cx + p.x * R, y: cx + p.y * R }))
        g.strokeStyle = 'rgba(190,240,255,0.34)'
        g.beginPath()
        g.moveTo(p0.x, p0.y)
        g.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y)
        g.stroke()

        // half-disc node facing outward, like a little receiver
        g.fillStyle = 'rgba(230,250,255,0.95)'
        g.beginPath()
        g.arc(p3.x, p3.y, Math.max(3, size / 150), w.angle - Math.PI / 2, w.angle + Math.PI / 2)
        g.fill()
      }

      const core = g.createRadialGradient(cx, cx, 0, cx, cx, R * 0.45)
      core.addColorStop(0, 'rgba(255,255,255,0.95)')
      core.addColorStop(0.35, 'rgba(150,235,255,0.45)')
      core.addColorStop(1, 'rgba(92,225,255,0)')
      g.fillStyle = core
      g.beginPath()
      g.arc(cx, cx, R * 0.45, 0, Math.PI * 2)
      g.fill()
    }

    function frame() {
      const R = size * 0.46
      const cx = size / 2
      const dpr = canvas.width / size
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(staticLayer, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'lighter'

      // floating particles drifting upward
      for (const p of particles) {
        if (!reduceMotion) p.y -= p.v
        if (p.y < -1) p.y = 1
        ctx.fillStyle = p.s > 0.85 ? 'rgba(92,225,255,0.9)' : 'rgba(255,255,255,0.55)'
        const d = p.s > 0.85 ? 3 : 2
        ctx.fillRect(cx + p.x * size * 0.5, cx + p.y * size * 0.5, d, d)
      }

      // messages travelling from the core out to the channels
      for (const pulse of pulses) {
        if (!reduceMotion) {
          pulse.t += pulse.speed
          if (pulse.t > 1) {
            pulse.t = 0
            pulse.wire = Math.floor(Math.random() * WIRE_COUNT)
          }
        }
        const pt = pointOnCurve(wires[pulse.wire].points, pulse.t)
        const x = cx + pt.x * R
        const y = cx + pt.y * R
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 9)
        halo.addColorStop(0, 'rgba(255,255,255,0.95)')
        halo.addColorStop(0.3, 'rgba(92,225,255,0.6)')
        halo.addColorStop(1, 'rgba(92,225,255,0)')
        ctx.fillStyle = halo
        ctx.fillRect(x - 9, y - 9, 18, 18)
      }
      ctx.globalCompositeOperation = 'source-over'

      if (!reduceMotion && visible) frameId = requestAnimationFrame(frame)
    }

    function start() {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(frame)
    }

    drawStatic()
    start()

    const resizeObserver = new ResizeObserver(() => {
      if (canvas.clientWidth !== size) {
        drawStatic()
        start()
      }
    })
    resizeObserver.observe(canvas)

    // Stop animating while the section is off screen.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    visibilityObserver.observe(canvas)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  return (
    <section className="band network-band" id="connections">
      <div className="wrap network">
        <div className="network-copy">
          <h2>One brain behind every conversation.</h2>
          <p className="lead">
            Vox plugs into the places your customers talk and the tools your team already uses.
            Every message, lead and booking runs through one agent that remembers the whole story.
          </p>
          <ul className="network-points">
            {NETWORK_POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

        <div className="network-art">
          <canvas ref={canvasRef} aria-hidden="true" />
          <div className="network-core"><BotFace size={64} /></div>
          {CONNECTIONS.map((name, i) => {
            const angle = (i / CONNECTIONS.length) * Math.PI * 2 - Math.PI / 2
            const style = { '--x': Math.cos(angle).toFixed(3), '--y': Math.sin(angle).toFixed(3) }
            return <span key={name} className="network-label" style={style}>{name}</span>
          })}
        </div>
      </div>
    </section>
  )
}
