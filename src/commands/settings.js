import { CommandError } from '../engine/errors.js'
import { MODES } from '../engine/session.js'
import { normalizeSettings } from '../study/settings.js'

const ALLOWED_KEYS = {
  reader: new Set(['units', 'defaultAspect', 'displayAspects', 'showReading', 'skipErrorItems']),
  card: new Set(['units', 'from', 'to', 'showCategory', 'showReading', 'skipErrorItems']),
  quiz: new Set(['units', 'from', 'to', 'autoSubmit', 'revealAfter', 'showReading', 'skipErrorItems']),
}

export function specs({ settingsStorage } = {}) {
  return [
    {
      id: 'settings.patch',
      params: ['patch'],
      run(session, { patch }) {
        if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
          throw new CommandError('invalid-settings', 'patch must be an object')
        }
        const draft = structuredClone(session.settings)
        for (const [mode, fields] of Object.entries(patch)) {
          if (!MODES.includes(mode) || !fields || typeof fields !== 'object' || Array.isArray(fields)) {
            throw new CommandError('invalid-settings', `Unknown mode in patch: ${mode}`)
          }
          for (const key of Object.keys(fields)) {
            if (!ALLOWED_KEYS[mode].has(key)) {
              throw new CommandError('invalid-settings', `Unknown setting field: ${mode}.${key}`)
            }
          }
          Object.assign(draft[mode], fields)
        }
        session.settings = normalizeSettings(draft)
        settingsStorage?.save(session.settings)
        return { settings: session.settings }
      },
    },
  ]
}
