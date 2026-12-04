import { describe, expect, it } from 'vitest'
import { DRAG_AXIS_THRESHOLD, dragAxis, dragDirection, dragShift } from './drag.js'

describe('drag geometry', () => {
  it('locks axis only past slop threshold', () => {
    expect(dragAxis(4, 3)).toBeNull()
    expect(dragAxis(DRAG_AXIS_THRESHOLD, 2)).toBe('x')
    expect(dragAxis(2, DRAG_AXIS_THRESHOLD)).toBe('y')
  })

  it('clamps walled directions to zero and travel to item width', () => {
    expect(dragShift(80, { canPrev: false, canNext: true, width: 320 })).toBe(0)
    expect(dragShift(-80, { canPrev: true, canNext: false, width: 320 })).toBe(0)
    expect(dragShift(-500, { canPrev: true, canNext: true, width: 320 })).toBe(-320)
  })

  it('resolves direction only when travel passes swipe threshold and target exists', () => {
    expect(dragDirection(-80, { canPrev: true, canNext: true })).toBe('next')
    expect(dragDirection(80, { canPrev: false, canNext: true })).toBeNull()
  })
})
