import * as THREE from 'three'
import { CORE, PORTRAIT, FINAL_CORE, PROJECT_SLOTS, cameraAt, chapterProgress, CHAPTERS, projectIndexAt } from './path.js'
import { voiceLevel } from '../vox.js'

// The 3D world the visitor flies through: storm clouds, armour that assembles, Vox's core,
// the app constellation, the builder's portrait, the project corridor and the final core.
// Loaded lazily (with three.js) by Flight.jsx.

const ADDITIVE = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }
const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2])
const chapter = (id) => CHAPTERS.find((c) => c.id === id)
const rand = (a, b) => a + Math.random() * (b - a)

// ---------- Textures drawn on canvases ----------

function canvasTexture(size, draw) {
  const c = document.createElement('canvas')
  c.width = size[0]
  c.height = size[1]
  draw(c.getContext('2d'), c.width, c.height)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const glowTexture = (inner, outer) => canvasTexture([128, 128], (g) => {
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.35, outer)
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
})

// A soft cloud puff made of overlapping blobs.
const cloudTexture = () => canvasTexture([256, 256], (g) => {
  for (let i = 0; i < 26; i++) {
    const x = rand(70, 186)
    const y = rand(80, 176)
    const r = rand(30, 70)
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, 'rgba(255,255,255,.22)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 256, 256)
  }
})

function textTexture(text, { size = 64, color = '#f6efe6', sub, subColor = '#f2b544' } = {}) {
  return canvasTexture([1024, 256], (g, w) => {
    g.font = `800 ${size}px "Saira Condensed", "Arial Narrow", sans-serif`
    g.fillStyle = color
    g.textAlign = 'center'
    g.shadowColor = 'rgba(0,0,0,.6)'
    g.shadowBlur = 12
    g.fillText(text.toUpperCase(), w / 2, 120)
    if (sub) {
      g.font = `600 30px "Saira Condensed", sans-serif`
      g.fillStyle = subColor
      g.fillText(sub.split('').join(' '), w / 2, 170)
    }
  })
}

// ---------- Pieces of the world ----------

// Dark sky dome: cold light above, a crimson glow around the horizon.
function sky() {
  return new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        varying vec3 vDir;
        void main() {
          float y = vDir.y;
          vec3 top = vec3(0.04, 0.05, 0.08);
          vec3 horizon = vec3(0.28, 0.05, 0.06);
          vec3 bottom = vec3(0.05, 0.01, 0.02);
          vec3 col = y > 0.0 ? mix(horizon, top, smoothstep(0.0, 0.5, y)) : mix(horizon, bottom, smoothstep(0.0, 0.4, -y));
          gl_FragColor = vec4(col, 1.0);
        }`,
    }),
  )
}

// Many cloud billboards in one draw call. Clouds near the camera fade out instead of popping.
function clouds(count) {
  const geo = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1))
  const centers = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const tints = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const deep = i > count * 0.72
    const z = deep ? rand(-340, -100) : rand(-105, 45)
    const angle = rand(0, Math.PI * 2)
    const r = deep ? rand(30, 80) : rand(7, 46)
    centers.set([Math.cos(angle) * r, Math.sin(angle) * r * 0.6 + rand(-3, 3), z], i * 3)
    scales[i] = deep ? rand(30, 60) : rand(10, 30)
    tints[i] = Math.random()
  }
  geo.setAttribute('center', new THREE.InstancedBufferAttribute(centers, 3))
  geo.setAttribute('scale', new THREE.InstancedBufferAttribute(scales, 1))
  geo.setAttribute('tint', new THREE.InstancedBufferAttribute(tints, 1))
  geo.instanceCount = count
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { map: { value: cloudTexture() }, uTime: { value: 0 } },
    vertexShader: `
      attribute vec3 center; attribute float scale; attribute float tint;
      varying vec2 vUv; varying float vFade; varying float vTint; varying float vY;
      uniform float uTime;
      void main() {
        vUv = uv; vTint = tint; vY = center.y;
        vec3 c = center + vec3(sin(uTime * 0.05 + tint * 6.0) * 2.0, 0.0, 0.0);
        vec4 mv = modelViewMatrix * vec4(c, 1.0);
        float d = -mv.z;
        vFade = smoothstep(5.0, 24.0, d) * (1.0 - smoothstep(180.0, 320.0, d));
        mv.xy += position.xy * scale;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D map;
      varying vec2 vUv; varying float vFade; varying float vTint; varying float vY;
      void main() {
        float a = texture2D(map, vUv).a;
        // Lit cold from above, warm red from below.
        vec3 cool = vec3(0.3, 0.33, 0.4);
        vec3 warm = vec3(0.5, 0.09, 0.08);
        vec3 col = mix(warm, cool, smoothstep(-10.0, 4.0, vY + vTint * 8.0));
        gl_FragColor = vec4(col, a * vFade * 0.75);
      }`,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.frustumCulled = false
  return { mesh, update: (t) => { mat.uniforms.uTime.value = t } }
}

// Light streaks rushing past the camera; they stretch with scroll speed.
function streaks(count) {
  const pos = new Float32Array(count * 6)
  const seeds = Array.from({ length: count }, () => ({ a: rand(0, Math.PI * 2), r: rand(2.5, 14), z: rand(-80, 0), speed: rand(0.6, 1.4) }))
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const colors = new Float32Array(count * 6)
  for (let i = 0; i < count; i++) {
    const warm = Math.random() > 0.35
    colors.set(warm ? [1, 0.55, 0.25, 1, 0.9, 0.7] : [0.5, 0.85, 1, 0.9, 1, 1], i * 6)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const mat = new THREE.LineBasicMaterial({ vertexColors: true, opacity: 0, ...ADDITIVE })
  const lines = new THREE.LineSegments(geo, mat)
  lines.frustumCulled = false
  function update(dt, speed, strength) {
    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      s.z += dt * (8 + speed * 900) * s.speed
      if (s.z > 2) s.z = rand(-80, -60)
      const x = Math.cos(s.a) * s.r
      const y = Math.sin(s.a) * s.r
      const len = 0.6 + speed * 260 * s.speed
      pos.set([x, y, s.z, x, y, s.z - len], i * 6)
    }
    geo.attributes.position.needsUpdate = true
    mat.opacity = Math.min(1, strength * (0.25 + speed * 60))
  }
  return { lines, update }
}

// Particle sphere that ripples with Vox's voice (the ripple runs in the vertex shader).
function particleSphere(count, radius, color, size) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    pos.set([Math.cos(golden * i) * r * radius, y * radius, Math.sin(golden * i) * r * radius], i * 3)
    seed[i] = i
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1))
  const mat = new THREE.ShaderMaterial({
    ...ADDITIVE,
    uniforms: { uTime: { value: 0 }, uLevel: { value: 0 }, uListen: { value: 0 }, uColor: { value: new THREE.Color(color) }, uScale: { value: 800 }, uSize: { value: size } },
    vertexShader: `
      uniform float uTime, uLevel, uListen, uScale, uSize;
      attribute float seed;
      void main() {
        float k = 1.0 + uLevel * 0.16 * sin(uTime * 9.0 + seed * 0.37) + 0.015 * sin(uTime * 1.6 + seed * 0.11)
                + uListen * 0.05 * sin(uTime * 4.0 + seed * 0.05);
        vec4 mv = modelViewMatrix * vec4(position * k, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uScale / -mv.z;
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(uColor, 0.95 * (1.0 - d * 1.6));
      }`,
  })
  return { points: new THREE.Points(geo, mat), mat }
}

const sprite = (tex, scale, extra = {}) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, ...ADDITIVE, ...extra }))
  s.scale.setScalar(scale)
  return s
}

// Vox's core: particles, a bright ball, glow, a wireframe shell and spinning rings.
function voxCore(radius, count) {
  const group = new THREE.Group()
  const sphere = particleSphere(count, radius, 0xbfefff, 0.05 * (radius / 1.5))
  group.add(sphere.points)
  const ball = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.28, 32, 32), new THREE.MeshBasicMaterial({ color: 0xeafcff }))
  group.add(ball)
  const glow = sprite(glowTexture('rgba(220,250,255,1)', 'rgba(127,220,255,.45)'), radius * 2.4)
  group.add(glow)
  const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(radius * 1.3, 1)), new THREE.LineBasicMaterial({ color: 0x7fdcff, opacity: 0.22, ...ADDITIVE }))
  group.add(shell)
  const rings = [[1.55, 0.01, 0xf2b544, 1.25, 0.2, 0.25, 1], [1.7, 0.007, 0xff4a3d, 1, -0.5, -0.18, 1], [1.43, 0.025, 0xff4a3d, 1.45, 0.9, 0.6, 0.35]].map(([r, tube, color, rx, ry, speed, arc]) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(radius * r, radius * tube, 8, 160, Math.PI * 2 * arc), new THREE.MeshBasicMaterial({ color, opacity: 0.9, ...ADDITIVE }))
    m.rotation.set(rx, ry, 0)
    group.add(m)
    return { m, speed }
  })
  const light = new THREE.PointLight(0x9fe6ff, 60, radius * 14, 1.6)
  group.add(light)
  let level = 0
  function update(t, dt, pointScale) {
    level += (voiceLevel.value - level) * Math.min(1, dt * 12)
    const listen = voiceLevel.listening ? 1 : 0
    sphere.mat.uniforms.uTime.value = t
    sphere.mat.uniforms.uLevel.value = level
    sphere.mat.uniforms.uListen.value = listen
    sphere.mat.uniforms.uScale.value = pointScale
    sphere.mat.uniforms.uColor.value.setHex(listen ? 0xff9a80 : 0xbfefff)
    sphere.points.rotation.y = t * 0.12
    ball.scale.setScalar(1 + level * 0.25 + Math.sin(t * 2) * 0.03)
    glow.scale.setScalar(radius * 2.4 * (1 + level * 0.45))
    shell.rotation.set(t * 0.05, t * 0.08, 0)
    rings.forEach(({ m, speed }) => { m.rotation.z += dt * speed * (1 + level * 2) })
  }
  return { group, update }
}

// Armour plates scattered in space that fly in and lock into three rings around the core.
function armour() {
  const group = new THREE.Group()
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xb3121d, metalness: 0.55, roughness: 0.35, emissive: 0x3a0306 })
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe9a93a, metalness: 0.8, roughness: 0.3, emissive: 0x2a1600 })
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.9 })
  const plates = []
  const RINGS = [{ r: 7, n: 12, tilt: [0.2, 0, 0] }, { r: 9.6, n: 16, tilt: [-0.35, 0.25, 0] }, { r: 12.4, n: 20, tilt: [0.5, -0.3, 0.4] }]
  RINGS.forEach((ring, ri) => {
    const holder = new THREE.Group()
    holder.rotation.set(...ring.tilt)
    group.add(holder)
    for (let i = 0; i < ring.n; i++) {
      const span = (Math.PI * 2) / ring.n
      const shape = new THREE.Shape()
      const a0 = i * span + 0.025
      const a1 = (i + 1) * span - 0.025
      const inner = ring.r
      const outer = ring.r + 1.1 + ri * 0.2
      shape.absarc(0, 0, outer, a0, a1, false)
      shape.absarc(0, 0, inner, a1, a0, true)
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 1, curveSegments: 6 })
      geo.translate(0, 0, -0.17)
      const mesh = new THREE.Mesh(geo, i % 5 === 2 ? goldMat : plateMat)
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edgeMat))
      holder.add(mesh)
      // Where it starts: far out, spun around.
      const dir = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-0.2, 1.2)).normalize()
      plates.push({ mesh, from: dir.multiplyScalar(rand(25, 55)), spin: new THREE.Euler(rand(-3, 3), rand(-3, 3), rand(-3, 3)), delay: rand(0, 0.45) })
    }
    holder.userData.speed = (ri % 2 ? -1 : 1) * (0.05 + ri * 0.02)
  })
  const suit = chapter('suit')
  function update(t, p) {
    // 0 before the suit-up chapter, 1 once it has assembled.
    const k = Math.min(1, Math.max(0, (p - suit.start) / ((suit.end - suit.start) * 0.85)))
    plates.forEach(({ mesh, from, spin, delay }) => {
      const a = Math.min(1, Math.max(0, (k - delay) / 0.55))
      const e = 1 - Math.pow(1 - a, 3)
      mesh.position.set(from.x * (1 - e), from.y * (1 - e), from.z * (1 - e))
      mesh.rotation.set(spin.x * (1 - e), spin.y * (1 - e), spin.z * (1 - e))
    })
    group.children.forEach((holder) => { holder.rotation.z = t * holder.userData.speed })
  }
  return { group, update }
}

// App nodes orbiting the core, wired to it, with data pulses running along the wires.
function constellation(apps) {
  const group = new THREE.Group()
  group.rotation.set(0.35, 0, 0.15)
  const nodes = apps.map((name, i) => {
    const a = (i / apps.length) * Math.PI * 2
    const r = 21 + (i % 3) * 2.5
    const at = new THREE.Vector3(Math.cos(a) * r, (i % 2 ? 1 : -1) * rand(0, 3), Math.sin(a) * r)
    const color = i % 2 ? 0xf2b544 : 0xff4a3d
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), new THREE.MeshBasicMaterial({ color }))
    node.position.copy(at)
    node.add(sprite(glowTexture('rgba(255,225,160,1)', 'rgba(255,110,60,.35)'), 3.6))
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture(name, { sub: 'LINKED' }), transparent: true, depthWrite: false }))
    label.scale.set(8, 2, 1)
    label.position.set(0, 2.2, 0)
    node.add(label)
    group.add(node)
    const wire = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), at]), new THREE.LineBasicMaterial({ color, opacity: 0.35, ...ADDITIVE }))
    group.add(wire)
    const pulse = sprite(glowTexture('rgba(255,255,255,1)', 'rgba(255,200,120,.6)'), 1.6)
    group.add(pulse)
    return { node, at, pulse, offset: Math.random() }
  })
  function update(t) {
    nodes.forEach(({ node, at, pulse, offset }) => {
      node.rotation.y = t * 1.5
      const k = (t * 0.35 + offset) % 1
      pulse.position.copy(at).multiplyScalar(k)
    })
    group.rotation.y = t * 0.03
  }
  return { group, update }
}

// A picture shown as a hologram: tinted, scan lines, glowing edges. uActive brings it to full colour.
function hologramPlane(tex, w, h) {
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { map: { value: tex }, uTime: { value: 0 }, uActive: { value: 0 }, uOpacity: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D map; uniform float uTime, uActive, uOpacity;
      varying vec2 vUv;
      void main() {
        vec3 tex = texture2D(map, vUv).rgb;
        float lum = dot(tex, vec3(0.3, 0.59, 0.11));
        vec3 holo = vec3(0.45, 0.85, 1.0) * (lum * 1.2 + 0.08);
        vec3 col = mix(holo, tex * 1.3, uActive);
        float scan = 0.86 + 0.14 * sin(vUv.y * 520.0 - uTime * 6.0);
        float band = smoothstep(0.0, 0.02, abs(fract(vUv.y * 0.6 - uTime * 0.15) - 0.5)) * 0.15 + 0.85;
        float e = 0.012;
        float edge = 1.0 - smoothstep(0.0, e, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
        vec3 edgeCol = mix(vec3(0.5, 0.86, 1.0), vec3(0.95, 0.71, 0.27), uActive);
        col = col * scan * band * (0.8 + 0.6 * uActive) + edge * edgeCol * 1.4;
        float flicker = 0.94 + 0.06 * sin(uTime * 37.0);
        gl_FragColor = vec4(col, uOpacity * (0.55 + 0.45 * uActive) * flicker + edge * 0.6 + uActive * 0.1);
      }`,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
  return { mesh, mat }
}

// The light cone under a hologram, as if projected from below.
function beam(width, height) {
  const geo = new THREE.ConeGeometry(width, height, 32, 1, true)
  const mat = new THREE.MeshBasicMaterial({ color: 0x7fdcff, opacity: 0.08, side: THREE.DoubleSide, ...ADDITIVE })
  return new THREE.Mesh(geo, mat)
}

function dust(count) {
  const pos = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) pos.set([rand(-60, 60), rand(-30, 30), rand(-360, 40)], i * 3)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  return new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xf2b544, size: 0.09, opacity: 0.7, ...ADDITIVE }))
}

// ---------- The flight ----------

// el: the element the canvas goes in. getProgress(): scroll progress 0..1.
// Returns { dispose, setFocusProject } or null when WebGL is unavailable.
export async function startFlight(el, { getProgress, apps, projects, portrait, onReady }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  await document.fonts?.ready
  const small = window.innerWidth < 760
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.25 : 1.5))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 2000)
  scene.add(camera)
  scene.add(sky())
  scene.add(new THREE.AmbientLight(0xffffff, 0.35))
  const under = new THREE.DirectionalLight(0xff3a2a, 2.2)
  under.position.set(0, -1, 0.4)
  scene.add(under)
  const top = new THREE.DirectionalLight(0x9fc4ff, 1.4)
  top.position.set(0.3, 1, 0.6)
  scene.add(top)

  const cloudLayer = clouds(small ? 90 : 160)
  scene.add(cloudLayer.mesh)
  const streakLayer = streaks(small ? 120 : 220)
  camera.add(streakLayer.lines)
  scene.add(dust(small ? 500 : 1000))

  const core = voxCore(2.6, small ? 1800 : 2600)
  core.group.position.set(...CORE)
  scene.add(core.group)
  const suit = armour()
  suit.group.position.set(...CORE)
  scene.add(suit.group)
  const apps3d = constellation(apps)
  apps3d.group.position.set(...CORE)
  scene.add(apps3d.group)

  const loader = new THREE.TextureLoader()
  const load = (url) => { const t = loader.load(url); t.colorSpace = THREE.SRGBColorSpace; return t }

  const face = hologramPlane(load(portrait), 8.5, 8.5)
  face.mesh.position.set(...PORTRAIT)
  face.mesh.lookAt(0, 1.2, -153)
  scene.add(face.mesh)
  const faceBeam = beam(3.2, 5)
  faceBeam.position.set(PORTRAIT[0], PORTRAIT[1] - 6.6, PORTRAIT[2])
  scene.add(faceBeam)

  const screens = projects.map((p, i) => {
    const tex = p.image ? load(p.image) : textTexture(p.name, { size: 120, color: '#ff4a3d', sub: p.kind })
    const plane = hologramPlane(tex, 9.6, 6)
    const slot = PROJECT_SLOTS[i]
    plane.mesh.position.set(...slot)
    plane.mesh.rotation.y = slot[0] < 0 ? 0.55 : -0.55
    scene.add(plane.mesh)
    const b = beam(4.4, 4)
    b.position.set(slot[0], slot[1] - 5, slot[2])
    scene.add(b)
    return plane
  })

  const finalCore = voxCore(14, small ? 3000 : 5000)
  finalCore.group.position.set(...FINAL_CORE)
  scene.add(finalCore.group)

  const resize = () => {
    const { width, height } = el.getBoundingClientRect()
    renderer.setSize(width, height, false)
    camera.aspect = width / Math.max(1, height)
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  const pointer = { x: 0, y: 0 }
  const onMove = (e) => { pointer.x = (e.clientX / window.innerWidth) * 2 - 1; pointer.y = (e.clientY / window.innerHeight) * 2 - 1 }
  window.addEventListener('pointermove', onMove, { passive: true })

  const clock = new THREE.Clock()
  const look = new THREE.Vector3()
  const sway = { x: 0, y: 0 }
  let p = getProgress()
  let lastP = p
  let speed = 0
  let t = 0
  let raf = 0
  const top3 = chapter('top')

  function render(dt) {
    const target = getProgress()
    p += (target - p) * Math.min(1, dt * 10)
    speed += (Math.abs(p - lastP) / Math.max(dt, 0.001) * 0.016 - speed) * 0.15
    lastP = p

    const cam = cameraAt(p)
    sway.x += (pointer.x - sway.x) * 0.04
    sway.y += (pointer.y - sway.y) * 0.04
    camera.position.set(...cam.pos)
    look.set(...cam.look)
    camera.lookAt(look)
    camera.translateX(sway.x * 0.8)
    camera.translateY(-sway.y * 0.5)
    // Warp: the field of view widens when scrolling fast.
    camera.fov = 55 + Math.min(18, speed * 1400)
    camera.updateProjectionMatrix()

    const pointScale = renderer.domElement.height
    cloudLayer.update(t)
    const intro = 1 - chapterProgress(chapter('how'), p)
    streakLayer.update(dt, speed, Math.max(0.15, intro) * (p < top3.end ? 1.4 : 1))
    core.update(t, dt, pointScale)
    suit.update(t, p)
    apps3d.update(t)
    finalCore.update(t, dt, pointScale)

    face.mat.uniforms.uTime.value = t
    face.mat.uniforms.uActive.value = Math.min(1, chapterProgress(chapter('builder'), p) * 3) * (voiceLevel.value > 0 ? 0.85 : 1)
    const current = projectIndexAt(p, projects.length)
    const inCorridor = p >= chapter('missions').start - 0.02
    screens.forEach((s, i) => {
      s.mat.uniforms.uTime.value = t
      const want = inCorridor && i === current ? 1 : 0
      s.mat.uniforms.uActive.value += (want - s.mat.uniforms.uActive.value) * Math.min(1, dt * 6)
    })

    renderer.render(scene, camera)
  }

  let visible = true
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
  io.observe(el)

  const frame = () => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!visible || document.hidden) return
    t += dt
    render(dt)
  }
  frame()
  onReady()

  return {
    dispose() {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        o.geometry?.dispose()
        if (o.material) { o.material.map?.dispose(); o.material.uniforms?.map?.value?.dispose(); o.material.dispose() }
      })
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
