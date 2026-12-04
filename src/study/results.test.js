import { describe, expect, it } from 'vitest'
import { accuracy, isPerfectScore, scoreEmoji } from './results.js'

describe('results tally', () => {
  it('calculates rounded accuracy and perfect check', () => {
    expect(accuracy({ correct: 0, wrong: 0 })).toBe(0)
    expect(accuracy({ correct: 4, wrong: 1 })).toBe(80)
    expect(isPerfectScore(100)).toBe(true)
    expect(isPerfectScore(99)).toBe(false)
  })

  it('picks a decade emoji deterministically with injected rng', () => {
    expect(scoreEmoji(100, () => 0)).toBe('🎉')
    expect(scoreEmoji(0, () => 0)).toBe('💀')
  })
})
