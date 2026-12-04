import { describe, expect, it } from 'vitest'
import { CURRENT_SLOT, PAGING_GAP, shiftWindow, slotKey, windowGap, windowOffset, windowSlots } from './window.js'

describe('paging window', () => {
  it('places current item in the 3rd slot (index 2)', () => {
    expect(CURRENT_SLOT).toBe(2)
    expect(windowSlots(10, 0, 5)).toEqual([null, null, 0, 1, 2])
    expect(windowSlots(10, 4, 5)).toEqual([2, 3, 4, 5, 6])
    expect(windowSlots(10, 9, 5)).toEqual([7, 8, 9, null, null])
  })

  it('shifts window by deleting one end and appending at the other', () => {
    expect(shiftWindow([null, null, 0, 1, 2], 10, 'next')).toEqual([null, 0, 1, 2, 3])
    expect(shiftWindow([null, 0, 1, 2, 3], 10, 'prev')).toEqual([null, null, 0, 1, 2])
    expect(shiftWindow([null, null, 0, 1, 2], 10, 'prev')).toBeNull()
  })

  it('computes slot offsets, gaps and keys cleanly', () => {
    expect(windowOffset(2)).toBe(0)
    expect(windowGap(3)).toBe(PAGING_GAP)
    expect(slotKey(null, 0)).toBe('empty-0')
    expect(slotKey(4, 2)).toBe('item-4')
  })
})
