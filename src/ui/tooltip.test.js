import { describe, expect, it } from 'vitest'
import { tooltipShift } from './tooltip.js'

describe('tooltip horizontal clamp', () => {
  it('clamps tooltips near right edge inside viewport margin', () => {
    const shift = tooltipShift({ anchorCenterX: 360, width: 220, viewportWidth: 390, margin: 8 })
    expect(360 + shift + 110).toBeLessThanOrEqual(382)
  })

  it('centers tooltips wider than viewport', () => {
    const shift = tooltipShift({ anchorCenterX: 300, width: 400, viewportWidth: 320, margin: 8 })
    expect(300 + shift).toBe(160)
  })
})
