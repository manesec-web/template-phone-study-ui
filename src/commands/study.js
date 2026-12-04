import { CommandError } from '../engine/errors.js'
import { buildCardItems, buildQuizItems, buildReaderItems } from '../study/items.js'
import { SAMPLE_UNITS } from '../study/sample-data.js'
import { createResults } from '../study/results.js'
import { canStart } from '../study/settings.js'

export function specs({ unitsData = SAMPLE_UNITS, rng = Math.random } = {}) {
  return [
    {
      id: 'study.start',
      enabled: (session) => canStart(session.settings, session.mode),
      run(session) {
        const mode = session.mode
        const modeSettings = session.settings[mode]
        let items = []
        if (mode === 'reader') items = buildReaderItems(modeSettings.units, unitsData)
        else if (mode === 'card') items = buildCardItems(modeSettings, unitsData, rng)
        else if (mode === 'quiz') items = buildQuizItems(modeSettings, unitsData, rng)

        if (items.length === 0) {
          throw new CommandError('no-items', '沒有符合條件的學習項目')
        }

        session.items = items
        session.index = 0
        session.flipped = false
        session.answer = { input: '', wrong: 0, revealed: false, verdict: null }
        session.results = createResults()
        session.finished = false
        session.screen = mode
        return { screen: mode, count: items.length }
      },
    },
    {
      id: 'study.finish',
      enabled: (session) => session.screen === 'card' || session.screen === 'quiz',
      run(session) {
        session.finished = true
        return { finished: true }
      },
    },
  ]
}
