import * as THREE from 'three'
import { voiceLevel } from './vox.js'

// The 3D holographic core. Kept apart from the component so three.js loads after the page,
// and only the parts of it used here end up in the bundle.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A soft round glow drawn on a canvas, used as a sprite texture.
function glowTexture(inner, outer) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.35, outer)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// Points spread evenly over a sphere (Fibonacci lattice).
function spherePoints(count, radius) {
  const out = new Float32Array(count * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    out[i * 3] = Math.cos(golden * i) * r * radius
    out[i * 3 + 1] = y * radius
    out[i * 3 + 2] = Math.sin(golden * i) * r * radius
  }
  return out
}

// Builds the scene and returns { update(t, dt), dispose }.
function buildScene(scene) {
  const add = (o) => { scene.add(o); return o }
  const additive = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }
  const root = add(new THREE.Group())

  // Particle sphere that ripples with Vox's voice.
  // The ripple runs in the vertex shader, so the CPU does no per-point work.
  const COUNT = 2400
  const sphereGeo = new THREE.BufferGeometry()
  sphereGeo.setAttribute('position', new THREE.BufferAttribute(spherePoints(COUNT, 1.5), 3))
  sphereGeo.setAttribute('seed', new THREE.BufferAttribute(Float32Array.from({ length: COUNT }, (_, i) => i), 1))
  const sphereMat = new THREE.ShaderMaterial({
    ...additive,
    uniforms: { uTime: { value: 0 }, uLevel: { value: 0 }, uListen: { value: 0 }, uColor: { value: new THREE.Color(0xbfefff) }, uScale: { value: 1 } },
    vertexShader: `
      uniform float uTime, uLevel, uListen, uScale;
      attribute float seed;
      void main() {
        float k = 1.0 + uLevel * 0.16 * sin(uTime * 9.0 + seed * 0.37) + 0.015 * sin(uTime * 1.6 + seed * 0.11)
                + uListen * 0.05 * sin(uTime * 4.0 + seed * 0.05);
        vec4 mv = modelViewMatrix * vec4(position * k, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = 0.05 * uScale / -mv.z;
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(uColor, 0.95 * (1.0 - d * 1.6));
      }`,
  })
  const sphere = new THREE.Points(sphereGeo, sphereMat)
  root.add(sphere)

  // Core: a bright ball and a wide glow.
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), new THREE.MeshBasicMaterial({ color: 0xeafcff }))
  root.add(core)
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(220,250,255,1)', 'rgba(127,220,255,.45)'), ...additive }))
  glow.scale.setScalar(3.6)
  root.add(glow)
  const redGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,74,61,.55)', 'rgba(214,31,42,.18)'), ...additive }))
  redGlow.scale.setScalar(6.5)
  redGlow.position.z = -1.5
  root.add(redGlow)

  // Wireframe shell.
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.95, 1)),
    new THREE.LineBasicMaterial({ color: 0x7fdcff, opacity: 0.22, ...additive }),
  )
  root.add(shell)

  // Gold and red rings at different tilts.
  const ring = (radius, tube, color, opacity, arc = Math.PI * 2) =>
    new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 160, arc), new THREE.MeshBasicMaterial({ color, opacity, ...additive }))
  const rings = [
    [ring(2.3, 0.012, 0xf2b544, 0.9), 1.25, 0.2, 0.25],
    [ring(2.55, 0.008, 0xff4a3d, 0.8), 1.0, -0.5, -0.18],
    [ring(2.15, 0.03, 0xff4a3d, 1, Math.PI * 0.7), 1.45, 0.9, 0.6],
    [ring(2.15, 0.03, 0xf2b544, 1, Math.PI * 0.4), 1.45, 0.9, 0.6],
  ].map(([mesh, rx, ry, speed], i) => {
    mesh.rotation.set(rx, ry, i * 2)
    root.add(mesh)
    return { mesh, speed }
  })

  // Armour plates: a segmented red and gold ring that suits up on load.
  const plates = new THREE.Group()
  plates.rotation.x = -0.35
  root.add(plates)
  const PLATES = 12
  const plateMat = new THREE.MeshBasicMaterial({ color: 0xc81d28, opacity: 0.8, transparent: true, side: THREE.DoubleSide })
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95 })
  const plateParts = []
  for (let i = 0; i < PLATES; i++) {
    const start = (i / PLATES) * Math.PI * 2 + 0.03
    const geo = new THREE.RingGeometry(2.85, 3.2, 10, 1, start, (Math.PI * 2) / PLATES - 0.06)
    const part = new THREE.Group()
    part.add(new THREE.Mesh(geo, plateMat))
    part.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat))
    plates.add(part)
    plateParts.push({ part, angle: start + Math.PI / PLATES, delay: i * 0.06 })
  }

  // App nodes in orbit, each wired back to the core.
  const nodes = Array.from({ length: 7 }, (_, i) => {
    const color = i % 2 ? 0xf2b544 : 0xff4a3d
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color }))
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(255,220,150,1)', 'rgba(255,120,60,.3)'), ...additive }))
    halo.scale.setScalar(0.6)
    mesh.add(halo)
    root.add(mesh)
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()])
    const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color, opacity: 0.25, ...additive }))
    root.add(line)
    return { mesh, line, radius: 3.5 + (i % 3) * 0.35, speed: 0.18 + i * 0.03, phase: i * 0.9, tilt: -0.6 + i * 0.2 }
  })

  // Dust far around the scene.
  const dustGeo = new THREE.BufferGeometry()
  const dust = new Float32Array(900 * 3)
  for (let i = 0; i < dust.length; i += 3) {
    const r = 5 + Math.random() * 7
    const a = Math.random() * Math.PI * 2
    const b = Math.acos(Math.random() * 2 - 1)
    dust[i] = r * Math.sin(b) * Math.cos(a); dust[i + 1] = r * Math.cos(b); dust[i + 2] = r * Math.sin(b) * Math.sin(a) - 3
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3))
  const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf2b544, size: 0.03, opacity: 0.6, ...additive }))
  scene.add(dustPts)

  const calm = new THREE.Color(0xbfefff)
  const alert = new THREE.Color(0xff7a5c)
  let level = 0

  function update(t, dt) {
    // Smooth the voice level so pulses feel organic.
    level += (voiceLevel.value - level) * Math.min(1, dt * 12)
    const listen = voiceLevel.listening ? 1 : 0

    sphereMat.uniforms.uTime.value = t
    sphereMat.uniforms.uLevel.value = level
    sphereMat.uniforms.uListen.value = listen
    sphere.rotation.y = t * 0.12
    sphereMat.uniforms.uColor.value.lerpColors(calm, alert, listen * (0.5 + 0.5 * Math.sin(t * 5)))

    const s = 1 + level * 0.25 + Math.sin(t * 2) * 0.03
    core.scale.setScalar(s)
    glow.scale.setScalar(3.6 * (1 + level * 0.45))
    shell.rotation.set(t * 0.05, t * 0.08, 0)
    rings.forEach(({ mesh, speed }) => { mesh.rotation.z += dt * speed * (1 + level * 2) })

    plates.rotation.z = t * 0.06
    plateParts.forEach(({ part, angle, delay }) => {
      // Suit-up: each plate flies in from outside, then locks in place.
      const p = Math.min(1, Math.max(0, (t - 0.2 - delay) / 0.7))
      const ease = 1 - Math.pow(1 - p, 3)
      const out = (1 - ease) * 3
      part.position.set(Math.cos(angle) * out, Math.sin(angle) * out, (1 - ease) * 2)
      part.visible = p > 0
    })
    plateMat.opacity = 0.55 + level * 0.35

    nodes.forEach((n) => {
      const a = t * n.speed + n.phase
      n.mesh.position.set(Math.cos(a) * n.radius, Math.sin(a) * n.radius * Math.sin(n.tilt), Math.sin(a) * n.radius * Math.cos(n.tilt))
      n.mesh.rotation.y = t * 2
      const p = n.line.geometry.attributes.position
      p.setXYZ(1, n.mesh.position.x, n.mesh.position.y, n.mesh.position.z)
      p.needsUpdate = true
      n.line.material.opacity = 0.15 + level * 0.6
    })
    dustPts.rotation.y = t * 0.015
  }

  function dispose() {
    scene.traverse((o) => {
      o.geometry?.dispose()
      if (o.material) { o.material.map?.dispose(); o.material.dispose() }
    })
  }

  // Point size is in pixels, so it follows the canvas height.
  const setPointScale = (px) => { sphereMat.uniforms.uScale.value = px }

  return { root, update, dispose, setPointScale }
}

// Renders the hologram into `el`. Calls onReady once the first frame is drawn.
// Returns a cleanup function, or null when WebGL is not available.
export function startHologram(el, onReady) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return null // No WebGL: keep the SVG reactor.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.z = 12.5
  const world = buildScene(scene)

  const resize = () => {
    const { width, height } = el.getBoundingClientRect()
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    camera.updateProjectionMatrix()
    world.setPointScale(height * renderer.getPixelRatio())
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  // Mouse tilts the whole hologram; scrolling down turns it and pulls the camera back.
  const pointer = { x: 0, y: 0 }
  const onMove = (e) => { pointer.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.y = (e.clientY / window.innerHeight) * 2 - 1 }
  window.addEventListener('pointermove', onMove, { passive: true })

  let visible = true
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
  io.observe(el)

  const still = reducedMotion()
  const clock = new THREE.Clock()
  let raf = 0
  let t = still ? 3 : 0
  const frame = () => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!visible || document.hidden) return
    t += dt
    const scroll = Math.min(1, window.scrollY / window.innerHeight)
    world.root.rotation.x += (pointer.y * 0.25 + scroll * 0.6 - world.root.rotation.x) * 0.05
    world.root.rotation.y += (pointer.x * 0.4 + scroll * 0.8 - world.root.rotation.y) * 0.05
    camera.position.z = 12.5 + scroll * 3
    world.update(t, dt)
    renderer.render(scene, camera)
  }
  if (still) { world.update(t, 0.016); renderer.render(scene, camera) } else frame()
  onReady()

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onMove)
    world.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
