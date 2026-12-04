import { describe, expect, it } from 'vitest'
import { GESTURE_MAX_WIDTH, SWIPE_THRESHOLD, resolveSwipe, swipeEnabled } from './swipe.js'

describe('swipe resolution', () => {
  it('resolves left and right beyond threshold', () => {
    expect(resolveSwipe(-SWIPE_THRESHOLD)).toBe('left')
    expect(resolveSwipe(SWIPE_THRESHOLD)).toBe('right')
    expect(resolveSwipe(SWIPE_THRESHOLD - 1)).toBeNull()
    expect(resolveSwipe(-(SWIPE_THRESHOLD - 1))).toBeNull()
  })

  it('enables gesture paging only at phone widths', () => {
    expect(swipeEnabled(390)).toBe(true)
    expect(swipeEnabled(GESTURE_MAX_WIDTH)).toBe(true)
    expect(swipeEnabled(GESTURE_MAX_WIDTH + 1)).toBe(false)
  })
})
