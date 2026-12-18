// ROI estimate for the calculator. Plain arithmetic so it is easy to check and test.
export const WEEKS_PER_MONTH = 4.33

export function estimateRoi(v) {
  const missed = v.enquiries * (v.missedPct / 100)
  const recovered = missed * (v.recoveredPct / 100)
  const extraSales = recovered * (v.closePct / 100)
  const revenue = extraSales * v.dealValue
  const hoursBack = v.hoursPerWeek * WEEKS_PER_MONTH
  const timeValue = hoursBack * v.hourlyCost
  return { recovered, extraSales, revenue, hoursBack, timeValue, monthly: revenue + timeValue }
}
