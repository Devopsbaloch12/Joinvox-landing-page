import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estimateRoi, WEEKS_PER_MONTH } from './roi.js'

const base = { enquiries: 300, missedPct: 30, recoveredPct: 50, closePct: 10, dealValue: 500, hoursPerWeek: 12, hourlyCost: 25 }

test('revenue comes from recovered missed enquiries', () => {
  const r = estimateRoi(base)
  // 300 * 30% = 90 missed, 50% recovered = 45, 10% close = 4.5 sales, * $500
  assert.equal(r.recovered, 45)
  assert.equal(r.extraSales, 4.5)
  assert.equal(r.revenue, 2250)
})

test('time value is weekly hours over a month at the hourly cost', () => {
  const r = estimateRoi(base)
  assert.equal(r.hoursBack, 12 * WEEKS_PER_MONTH)
  assert.equal(r.timeValue, 12 * WEEKS_PER_MONTH * 25)
  assert.equal(r.monthly, r.revenue + r.timeValue)
})

test('no missed enquiries and no admin hours means no value', () => {
  const r = estimateRoi({ ...base, missedPct: 0, hoursPerWeek: 0 })
  assert.equal(r.monthly, 0)
})
