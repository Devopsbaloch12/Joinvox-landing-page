import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answer, INTENTS, FALLBACK } from './vox.js'
import { PROJECTS } from './content.js'

const id = (text) => answer(text).id

test('demo requests reach the right intent', () => {
  assert.equal(id('Move my 3pm meeting to tomorrow'), 'calendar')
  assert.equal(id('Check my inbox and draft replies'), 'email')
  assert.equal(id('Open a GitHub issue for the login bug'), 'code')
  assert.equal(id('How many sign-ups this week? Put them in the sales sheet'), 'data')
  assert.equal(id('What is MCP?'), 'mcp')
  assert.equal(id('How do I join the waitlist?'), 'access')
})

test('questions about the builder reach the right intent', () => {
  assert.equal(id('Who is Arbaz Baloch?'), 'arbaz')
  assert.equal(id('Tell me about DreamCore'), 'dreamcore')
  assert.equal(id('What is Bytdesk?'), 'bytdesk')
  assert.equal(id("What is Let's HAB?"), 'letshab')
  assert.equal(id('How many years of experience does he have?'), 'experience')
  assert.equal(id('Show me his projects'), 'projects')
  assert.equal(id('Can I work with him?'), 'contact')
})

test('greetings and generic questions only win when nothing specific matched', () => {
  assert.equal(id('Hey Vox'), 'greet')
  assert.equal(id('What can you do?'), 'what')
  assert.equal(id('Hey, check my inbox'), 'email')
})

test('unknown or empty input falls back', () => {
  assert.equal(answer(''), FALLBACK)
  assert.equal(answer('purple elephants dancing'), FALLBACK)
})

test('every focused project exists in the project list', () => {
  const names = PROJECTS.map((p) => p.name)
  for (const intent of INTENTS.filter((i) => i.focus)) assert.ok(names.includes(intent.focus), intent.focus)
})

test('asking about any project card highlights that project', () => {
  for (const p of PROJECTS) assert.equal(answer(`Tell me about ${p.name}`).focus, p.name, p.name)
})
