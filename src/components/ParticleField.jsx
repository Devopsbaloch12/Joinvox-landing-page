import { useEffect, useRef } from 'react'
import { PARTICLE_SCENES } from '../content.js'

// One fixed field of glowing particles behind the whole page. As you scroll, the particles
// morph from shape to shape (brain, chaos, globe, lightbulb, Vox's face), bursting apart
// between shapes. Floating outlined triangles drift past with parallax.

const COLORS = ['#5ce1ff', '#ffffff', '#ffb35c']
const COLOR_SHARE = [0.55, 0.3, 0.15]

function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const smoothstep = (t) => t * t * (3 - 2 * t)
const clamp01 = (n) => Math.min(1, Math.max(0, n))

// ---- Shape generators: each returns N points as a flat [x, y, z, ...] array, roughly in -1..1.

function brain(n, rand) {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    const inside = rand() < 0.15 ? 0.6 + rand() * 0.35 : 1
    const r = inside * (1 + 0.09 * Math.sin(7 * theta) * Math.sin(6 * phi))
    let x = r * Math.sin(phi) * Math.cos(theta) * 1.15
    let y = r * Math.cos(phi) * 0.82
    const z = r * Math.sin(phi) * Math.sin(theta) * 0.95
    x += Math.sign(x) * 0.07 // the groove between the two halves
    if (y > 0.5) y = 0.5 + (y - 0.5) * 0.35 // flatter underside
    out.set([x, y, z], i * 3)
  }
  return out
}

function bulb(n, rand) {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2
    if (rand() < 0.72) {
      const phi = Math.acos(2 * rand() - 1)
      const r = 0.72
      out.set([r * Math.sin(phi) * Math.cos(a), -0.3 + r * Math.cos(phi), r * Math.sin(phi) * Math.sin(a)], i * 3)
    } else {
      const y = 0.32 + rand() * 0.62
      const r = (0.34 - (y - 0.32) * 0.12) * (1 + 0.07 * Math.sin(y * 42))
      out.set([r * Math.cos(a), y, r * Math.sin(a)], i * 3)
    }
  }
  return out
}

function globe(n, rand) {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    let theta = rand() * Math.PI * 2
    let phi = Math.acos(2 * rand() - 1)
    const pick = rand()
    if (pick < 0.35) phi = (Math.round((phi / Math.PI) * 10) / 10) * Math.PI // latitude rings
    else if (pick < 0.7) theta = (Math.round((theta / (Math.PI * 2)) * 14) / 14) * Math.PI * 2 // meridians
    out.set([Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)], i * 3)
  }
  return out
}

// Vox's head: a rounded box with ear pods and happy eyes on the visor.
function voxFace(n, rand) {
  const out = new Float32Array(n * 3)
  const arc = (cx, t, w, h) => [cx + (t - 0.5) * w, -h * Math.sin(t * Math.PI), 0.86]
  for (let i = 0; i < n; i++) {
    const pick = rand()
    let p
    if (pick < 0.12) p = arc(-0.38, rand(), 0.42, 0.2)
    else if (pick < 0.24) p = arc(0.38, rand(), 0.42, 0.2)
    else if (pick < 0.3) { const t = rand(); p = [(t - 0.5) * 0.34, 0.3 + 0.1 * Math.sin(t * Math.PI), 0.86] }
    else if (pick < 0.4) {
      const side = rand() < 0.5 ? -1 : 1, a = rand() * Math.PI * 2, r = Math.sqrt(rand())
      p = [side * 1.22, Math.sin(a) * r * 0.42, Math.cos(a) * r * 0.25]
    } else {
      // surface of a rounded box, pushed toward an ellipsoid
      let x = rand() * 2 - 1, y = rand() * 2 - 1, z = rand() * 2 - 1
      const axis = Math.floor(rand() * 3)
      if (axis === 0) x = Math.sign(x) || 1
      if (axis === 1) y = Math.sign(y) || 1
      if (axis === 2) z = Math.sign(z) || 1
      const len = Math.hypot(x, y, z) ** 0.35
      p = [(x / len) * 1.1, (y / len) * 0.88, (z / len) * 0.8]
    }
    out.set(p, i * 3)
  }
  return out
}

function chaos(n, rand) {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) out.set([(rand() * 2 - 1) * 1.9, (rand() * 2 - 1) * 1.1, rand() * 2 - 1], i * 3)
  return out
}

const GENERATORS = { brain, bulb, globe, vox: voxFace, chaos }

export default function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = window.innerWidth < 760 ? 1800 : 3800

    // Every particle has a position in every shape, plus its own burst direction and colour.
    const shapes = {}
    for (const [name, make] of Object.entries(GENERATORS)) shapes[name] = make(count, seededRandom(name.length * 97 + 11))
    const rand = seededRandom(5)
    const burst = Float32Array.from({ length: count * 3 }, () => (rand() * 2 - 1) * 0.9)
    const sizes = Float32Array.from({ length: count }, () => 0.9 + rand() * 1.9)
    const colorOf = Uint8Array.from({ length: count }, () => {
      const r = rand()
      return r < COLOR_SHARE[0] ? 0 : r < COLOR_SHARE[0] + COLOR_SHARE[1] ? 1 : 2
    })
    const triangles = Array.from({ length: 16 }, () => ({
      x: rand(), y: rand() * 1.4 - 0.2, depth: 0.3 + rand() * 0.9, size: 10 + rand() * 26,
      spin: (rand() - 0.5) * 0.6, angle: rand() * 6.28, color: COLORS[Math.floor(rand() * 3)],
    }))

    let width = 0, height = 0, dpr = 1, frame = 0
    let anchors = []
    let narrow = false
    // Cursor position in screen pixels; particles near it are pushed away.
    const mouse = { x: -9999, y: -9999 }
    const onMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onMouseLeave = () => { mouse.x = mouse.y = -9999 }

    function measure() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      narrow = width < 760
      canvas.width = width * dpr
      canvas.height = height * dpr
      // Each scene starts when its section is 40% up the screen.
      anchors = PARTICLE_SCENES.map((scene) => {
        const el = document.getElementById(scene.section)
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0
        // On phones every shape sits centred (or where scene.mobile says) and a little dimmer.
        const placed = narrow ? { ...scene, x: 0.5, alpha: scene.alpha * 0.6, ...scene.mobile } : scene
        return { ...placed, at: Math.max(0, top - height * 0.4) }
      }).sort((a, b) => a.at - b.at)
    }

    function sceneAt(scrollY) {
      let i = 0
      while (i < anchors.length - 1 && scrollY >= anchors[i + 1].at) i++
      const a = anchors[i]
      const b = anchors[Math.min(i + 1, anchors.length - 1)]
      const span = Math.max(1, b.at - a.at)
      // Hold each shape for most of its section and morph near the boundary.
      const t = a === b ? 0 : smoothstep(clamp01(((scrollY - a.at) / span - 0.55) / 0.45))
      return { a, b, t }
    }

    function draw(time) {
      frame = 0
      const { a, b, t } = sceneAt(window.scrollY)
      const A = shapes[a.shape], B = shapes[b.shape]
      const lerp = (u, v) => u + (v - u) * t
      const cx = lerp(a.x, b.x) * width
      const cy = lerp(a.y ?? 0.5, b.y ?? 0.5) * height
      const scale = lerp(a.scale, b.scale) * Math.min(width, height)
      const alpha = lerp(a.alpha, b.alpha)
      const blast = Math.sin(t * Math.PI) * 1.2 // particles fly apart mid-morph
      const rot = time * 0.00012 + window.scrollY * 0.0004
      const cos = Math.cos(rot), sin = Math.sin(rot)
      const drift = time * 0.0003

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      for (let c = 0; c < COLORS.length; c++) {
        ctx.fillStyle = COLORS[c]
        for (let i = 0; i < count; i++) {
          if (colorOf[i] !== c) continue
          const k = i * 3
          let x = A[k] + (B[k] - A[k]) * t + burst[k] * blast
          let y = A[k + 1] + (B[k + 1] - A[k + 1]) * t + burst[k + 1] * blast
          let z = A[k + 2] + (B[k + 2] - A[k + 2]) * t + burst[k + 2] * blast
          x += Math.sin(drift + i) * 0.012
          y += Math.cos(drift * 1.3 + i) * 0.012
          const rx = x * cos - z * sin
          const rz = x * sin + z * cos
          const persp = 1 / (1.6 - rz * 0.45)
          let px = cx + rx * scale * persp
          let py = cy + y * scale * persp
          const dx = px - mouse.x, dy = py - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 19600) { // within 140px of the cursor
            const push = (1 - Math.sqrt(d2) / 140) * 46
            const d = Math.sqrt(d2) || 1
            px += (dx / d) * push
            py += (dy / d) * push
          }
          if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue
          ctx.globalAlpha = Math.min(1, alpha * (0.6 + 0.6 * clamp01((rz + 1) / 2)))
          const s = sizes[i] * persp * (narrow ? 1.1 : 1.9)
          ctx.fillRect(px, py, s, s)
        }
      }

      // Floating outlined triangles, moving up slower than the page (parallax).
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineWidth = 1.5
      for (const tri of triangles) {
        const y = ((tri.y - window.scrollY * 0.00025 * tri.depth) % 1.4 + 1.4) % 1.4 - 0.2
        const angle = tri.angle + time * 0.0004 * tri.spin
        const size = tri.size * tri.depth
        ctx.globalAlpha = 0.25 + tri.depth * 0.35
        ctx.strokeStyle = tri.color
        ctx.beginPath()
        for (let v = 0; v < 3; v++) {
          const va = angle + (v * Math.PI * 2) / 3
          const vx = tri.x * width + Math.cos(va) * size * Math.abs(Math.cos(angle * 0.7))
          const vy = y * height + Math.sin(va) * size
          v === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy)
        }
        ctx.closePath()
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }

    measure()
    frame = requestAnimationFrame(draw)
    // Section positions change as images load and fonts swap; re-measure now and then.
    const remeasure = setInterval(measure, 2000)
    const onResize = () => { measure(); if (reduceMotion) draw(0) }
    const onScroll = () => { if (reduceMotion && !frame) frame = requestAnimationFrame(draw) }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(frame)
      clearInterval(remeasure)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
