import { describe, expect, it } from 'vitest'
import { createSettingsStorage } from './settings.js'

function memoryStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  }
}

describe('settings storage', () => {
  it('falls back to defaults on corrupt JSON and preserves valid saves', () => {
    const storage = memoryStorage()
    const adapter = createSettingsStorage({ storage })
    storage.setItem(adapter.key, '{bad json')
    const fallback = adapter.load()
    expect(fallback.reader.defaultAspect).toBe('basic')

    fallback.quiz.revealAfter = 5
    expect(adapter.save(fallback)).toBe(true)
    expect(adapter.load().quiz.revealAfter).toBe(5)
  })
})
