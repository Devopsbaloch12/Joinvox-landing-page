import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CHAPTERS, KEYFRAMES, PROJECT_SLOTS, chapterAt, chapterVisibility, cameraAt, projectIndexAt, progressForProject } from './path.js'

test('chapters cover the whole flight with no gaps or overlaps', () => {
  assert.equal(CHAPTERS[0].start, 0)
  assert.equal(CHAPTERS.at(-1).end, 1)
  for (let i = 1; i < CHAPTERS.length; i++) assert.equal(CHAPTERS[i].start, CHAPTERS[i - 1].end, CHAPTERS[i].id)
})

test('chapterAt finds the chapter for any progress, including the very end', () => {
  assert.equal(chapterAt(0).id, 'top')
  assert.equal(chapterAt(0.5).id, 'commands')
  assert.equal(chapterAt(1).id, 'waitlist')
})

test('chapter text is visible in the middle of its chapter and hidden outside it', () => {
  for (const c of CHAPTERS) {
    assert.equal(chapterVisibility(c, (c.start + c.end) / 2), 1, c.id)
    if (c.start > 0) assert.equal(chapterVisibility(c, c.start - 0.01), 0, c.id)
    if (c.end < 1) assert.equal(chapterVisibility(c, c.end + 0.01), 0, c.id)
  }
  assert.equal(chapterVisibility(CHAPTERS[0], 0), 1, 'first chapter visible at the top')
  assert.equal(chapterVisibility(CHAPTERS.at(-1), 1), 1, 'last chapter visible at the bottom')
})

test('the camera passes exactly through every keyframe', () => {
  for (const k of KEYFRAMES) {
    const { pos, look } = cameraAt(k.p)
    pos.forEach((v, i) => assert.ok(Math.abs(v - k.pos[i]) < 1e-9, `pos at ${k.p}`))
    look.forEach((v, i) => assert.ok(Math.abs(v - k.look[i]) < 1e-9, `look at ${k.p}`))
  }
})

test('keyframes are in order and the camera never jumps', () => {
  for (let i = 1; i < KEYFRAMES.length; i++) assert.ok(KEYFRAMES[i].p > KEYFRAMES[i - 1].p)
  let prev = cameraAt(0).pos
  for (let p = 0.001; p <= 1; p += 0.001) {
    const { pos } = cameraAt(p)
    const step = Math.hypot(pos[0] - prev[0], pos[1] - prev[1], pos[2] - prev[2])
    assert.ok(step < 2, `jump of ${step.toFixed(2)} at ${p.toFixed(3)}`)
    prev = pos
  }
})

test('flying to a project lands on that project in the corridor', () => {
  for (let i = 0; i < 6; i++) assert.equal(projectIndexAt(progressForProject(i, 6), 6), i)
})

test('in the corridor the camera stops in front of the project being shown', () => {
  PROJECT_SLOTS.forEach((slot, i) => {
    const { pos } = cameraAt(progressForProject(i, PROJECT_SLOTS.length))
    assert.ok(Math.abs(pos[2] - (slot[2] + 14)) < 1e-9, `project ${i}`)
  })
})
