// The flight: which chapter is on screen at each point of the scroll, and where the camera is.
// Pure math, no three.js, so it can be tested in Node.
// p (progress) runs from 0 at the top of the flight to 1 at the end.

// Points of interest in the 3D world (x, y, z). The camera flies toward -z.
export const CORE = [0, 0, -110]
export const PORTRAIT = [-8.5, 0.5, -166]
export const FINAL_CORE = [0, 0, -330]
// Project holograms line a corridor, alternating sides.
export const PROJECT_SLOTS = [0, 1, 2, 3, 4, 5].map((i) => [i % 2 ? 6.5 : -6.5, i % 2 ? -0.5 : 0.8, -200 - i * 20])

// Chapters in scroll order. `hold` chapters keep their text fully visible for longer
// (they have something to read or use). Ids double as the anchors the menu links to.
export const CHAPTERS = [
  { id: 'top', sector: 'Launch', start: 0, end: 0.1 },
  { id: 'suit', sector: 'Suit-up', start: 0.1, end: 0.22 },
  { id: 'how', sector: 'Core', start: 0.22, end: 0.35 },
  { id: 'mcp', sector: 'Network', start: 0.35, end: 0.48 },
  { id: 'commands', sector: 'Live', start: 0.48, end: 0.6, hold: true },
  { id: 'builder', sector: 'Operator', start: 0.6, end: 0.71, hold: true },
  { id: 'missions', sector: 'Missions', start: 0.71, end: 0.9 },
  { id: 'waitlist', sector: 'Access', start: 0.9, end: 1, hold: true },
]

// Camera keyframes: at progress p the camera is at `pos` looking at `look`.
export const KEYFRAMES = [
  { p: 0, pos: [0, 3, 40], look: [0, 0, -40] },
  { p: 0.1, pos: [0, 1, -30], look: [0, 0, -110] },
  { p: 0.2, pos: [0, 0.5, -80], look: CORE },
  { p: 0.28, pos: [5, 1.5, -96], look: CORE },
  { p: 0.36, pos: [16, 5, -100], look: CORE },
  { p: 0.44, pos: [-14, 7, -96], look: CORE },
  { p: 0.5, pos: [-8, 1, -97], look: [4, 0, -110] },
  { p: 0.58, pos: [-7, 1.2, -96], look: [4, 0, -110] },
  { p: 0.63, pos: [0, 4, -140], look: [-3, 0.5, -168] },
  { p: 0.69, pos: [0, 1.2, -153], look: [-2, 0.6, -168] },
  // One stop per project hologram (added below), then the dive into the final core.
  { p: 0.95, pos: [0, 0, -322], look: FINAL_CORE },
  { p: 1, pos: [0, 0, -329], look: FINAL_CORE },
]

export const clamp01 = (n) => Math.min(1, Math.max(0, n))
export const smooth = (t) => t * t * (3 - 2 * t)

export function chapterAt(p) {
  return CHAPTERS.find((c) => p >= c.start && p < c.end) || CHAPTERS[CHAPTERS.length - 1]
}

// How visible a chapter's text is at progress p (0..1): fades in at the start and out at the end.
// The first chapter is visible from the very top and the last one stays visible at the bottom.
export function chapterVisibility(chapter, p) {
  const len = chapter.end - chapter.start
  const fade = len * (chapter.hold ? 0.12 : 0.22)
  const fadeIn = chapter.start === 0 ? 1 : clamp01((p - chapter.start) / fade)
  const fadeOut = chapter.end === 1 ? 1 : clamp01((chapter.end - p) / fade)
  return Math.min(fadeIn, fadeOut)
}

// Progress through one chapter (0 at its start, 1 at its end).
export const chapterProgress = (chapter, p) => clamp01((p - chapter.start) / (chapter.end - chapter.start))

// Which project the mission corridor is showing at progress p.
export function projectIndexAt(p, count) {
  const missions = CHAPTERS.find((c) => c.id === 'missions')
  return Math.min(count - 1, Math.floor(chapterProgress(missions, p) * count))
}

// The progress at which the corridor centres on project i (used to fly to a project).
export function progressForProject(i, count) {
  const missions = CHAPTERS.find((c) => c.id === 'missions')
  return missions.start + ((i + 0.5) / count) * (missions.end - missions.start)
}

// The corridor: at each project's progress the camera stops in front of its hologram, framed to one
// side so the project's text card fits on the other.
PROJECT_SLOTS.forEach((slot, i) => {
  KEYFRAMES.push({ p: progressForProject(i, PROJECT_SLOTS.length), pos: [-slot[0] * 0.15, 1, slot[2] + 14], look: [slot[0] * 0.35, 0.5, slot[2]] })
})
KEYFRAMES.sort((a, b) => a.p - b.p)

// Catmull-Rom spline through the keyframes, so the camera moves in smooth curves and passes
// exactly through each keyframe at its progress.
function catmull(a, b, c, d, t) {
  const t2 = t * t
  const t3 = t2 * t
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3)
}

export function cameraAt(p) {
  const q = clamp01(p)
  let i = KEYFRAMES.findIndex((k, n) => n < KEYFRAMES.length - 1 && q >= k.p && q <= KEYFRAMES[n + 1].p)
  if (i < 0) i = KEYFRAMES.length - 2
  const k0 = KEYFRAMES[Math.max(0, i - 1)]
  const k1 = KEYFRAMES[i]
  const k2 = KEYFRAMES[i + 1]
  const k3 = KEYFRAMES[Math.min(KEYFRAMES.length - 1, i + 2)]
  const t = smooth((q - k1.p) / (k2.p - k1.p))
  const lerp = (key) => [0, 1, 2].map((axis) => catmull(k0[key][axis], k1[key][axis], k2[key][axis], k3[key][axis], t))
  return { pos: lerp('pos'), look: lerp('look') }
}
