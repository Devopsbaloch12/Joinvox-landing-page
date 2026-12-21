import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { PROJECTS, NAV_LINKS, DEMOS, BUILDER, HERO_COMMANDS } from './content.js'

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
  for (const link of [...NAV_LINKS, { href: '#waitlist' }, { href: '#top' }]) {
    assert.ok(source.includes(`id="${link.href.slice(1)}"`), `no section with id for ${link.href}`)
  }
})

test('every demo and hero command shows at least one tool call', () => {
  for (const d of DEMOS) assert.ok(d.said && d.reply && d.calls.length > 0, d.id)
  for (const c of HERO_COMMANDS) assert.ok(c.said && c.tools.length > 0, c.said)
})
