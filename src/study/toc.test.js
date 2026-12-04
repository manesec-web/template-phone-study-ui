import { describe, expect, it } from 'vitest'
import { buildReaderItems } from './items.js'
import { filterTocGroups } from './toc.js'

describe('toc grouping and search', () => {
  it('groups items by unit and highlights matching terms', () => {
    const items = buildReaderItems([1, 2])
    const all = filterTocGroups(items, 0, '')
    expect(all.map((g) => g.unit)).toEqual([1, 2])
    expect(all[0].rows[0].current).toBe(true)

    const filtered = filterTocGroups(items, 0, 'habit')
    expect(filtered.length).toBe(1)
    expect(filtered[0].unit).toBe(2)
    expect(filtered[0].rows[0].parts.some((p) => p.highlight)).toBe(true)
  })
})
