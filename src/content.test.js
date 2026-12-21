import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { PROJECTS, NAV_LINKS, BUILDER, HERO_SUGGESTIONS, BUILDER_SUGGESTIONS } from './content.js'
import { CHAPTERS } from './flight/path.js'
import { answer, FALLBACK } from './vox.js'

const publicFile = (path) => new URL(`../public${path}`, import.meta.url)

test('every image the page uses exists in /public', () => {
  for (const p of PROJECTS.filter((p) => p.image)) {
    assert.ok(existsSync(publicFile(p.image)), `${p.name}: missing ${p.image}`)
  }
  assert.ok(existsSync(publicFile(BUILDER.photo)), `missing ${BUILDER.photo}`)
})

test('project links are absolute https URLs', () => {
  for (const p of PROJECTS.filter((p) => p.url)) {
    assert.match(p.url, /^https:\/\//, p.name)
  }
})

test('every menu link points at a section that exists', () => {
  const componentsDir = new URL('./components/', import.meta.url)
  const source = readdirSync(componentsDir).map((f) => readFileSync(new URL(f, componentsDir), 'utf8')).join('\n')
  // Flight chapters get their ids from CHAPTERS; other sections have them written in the component.
  const ids = new Set(CHAPTERS.map((c) => c.id))
  for (const link of [...NAV_LINKS, { href: '#waitlist' }, { href: '#top' }]) {
    const id = link.href.slice(1)
    assert.ok(ids.has(id) || source.includes(`id="${id}"`), `no section with id for ${link.href}`)
  }
})

test('every suggestion chip gets a real answer from Vox, not the fallback', () => {
  for (const s of [...HERO_SUGGESTIONS, ...BUILDER_SUGGESTIONS]) assert.notEqual(answer(s), FALLBACK, s)
})
