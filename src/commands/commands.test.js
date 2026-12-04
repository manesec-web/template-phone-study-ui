import { describe, expect, it } from 'vitest'
import { createRegistry } from '../engine/registry.js'
import { createSession } from '../engine/session.js'
import { allSpecs } from './index.js'

function setup(deps = {}) {
  const reg = createRegistry()
  reg.registerAll(allSpecs(deps))
  const session = createSession()
  return { reg, session }
}

describe('template command suite', () => {
  it('boots units, skips empty units on selectAll, and rejects toggling empty unit', async () => {
    const { reg, session } = setup()
    const boot = await reg.dispatch(session, 'app.boot')
    expect(boot.ok).toBe(true)
    expect(session.units.length).toBe(12)

    const emptyErr = reg.dispatch(session, 'picker.toggleUnit', { unit: 3 })
    expect(emptyErr.ok).toBe(false)
    expect(emptyErr.error.code).toBe('unit-empty')

    reg.dispatch(session, 'nav.go', { screen: 'picker', mode: 'reader' })
    reg.dispatch(session, 'picker.selectAllUnits')
    expect(session.settings.reader.units).not.toContain(3)
    expect(session.settings.reader.units).not.toContain(7)
    expect(session.settings.reader.units).toContain(1)
  })

  it('enforces settings white-list and locked source/target invariant', () => {
    const { reg, session } = setup()
    const bad = reg.dispatch(session, 'settings.patch', { patch: { card: { bogus: 1 } } })
    expect(bad.ok).toBe(false)
    expect(bad.error.code).toBe('invalid-settings')

    reg.dispatch(session, 'settings.patch', { patch: { card: { from: 'extended', to: ['extended', 'usage'] } } })
    expect(session.settings.card.to).toEqual(['usage'])
  })

  it('pages cards and resets flipped state on move', async () => {
    const { reg, session } = setup({ rng: () => 0 })
    await reg.dispatch(session, 'app.boot')
    reg.dispatch(session, 'nav.go', { screen: 'picker', mode: 'card' })
    reg.dispatch(session, 'study.start')
    expect(session.screen).toBe('card')
    reg.dispatch(session, 'card.flip')
    expect(session.flipped).toBe(true)
    reg.dispatch(session, 'card.next')
    expect(session.index).toBe(1)
    expect(session.flipped).toBe(false)
  })

  it('grades quiz answers, reveals after N misses, and advances manually only', async () => {
    const { reg, session } = setup({ rng: () => 0 })
    await reg.dispatch(session, 'app.boot')
    reg.dispatch(session, 'nav.go', { screen: 'picker', mode: 'quiz' })
    reg.dispatch(session, 'settings.patch', { patch: { quiz: { autoSubmit: false, revealAfter: 2 } } })
    reg.dispatch(session, 'study.start')

    reg.dispatch(session, 'quiz.input', { op: 'append', text: 'wrong1' })
    const r1 = reg.dispatch(session, 'quiz.submit')
    expect(r1.result.status).toBe('wrong')
    expect(session.answer.revealed).toBe(false)

    const r2 = reg.dispatch(session, 'quiz.submit')
    expect(r2.result.status).toBe('revealed')
    expect(session.answer.revealed).toBe(true)
    expect(session.index).toBe(0)

    reg.dispatch(session, 'quiz.advance')
    expect(session.index).toBe(1)
  })

  it('copies deep link via injected clipboard', async () => {
    let copied = ''
    const { reg, session } = setup({
      getUrl: () => 'https://example.test/template/',
      copyText: async (text) => {
        copied = text
      },
    })
    const res = await reg.dispatch(session, 'link.copy', { itemId: 'u1-1' })
    expect(res.ok).toBe(true)
    expect(copied).toBe('https://example.test/template/?item=u1-1')
  })
})
