import { CommandError } from '../engine/errors.js'
import { SAMPLE_UNITS, summarizeUnits } from '../study/sample-data.js'

export function specs({ loadUnits = async () => SAMPLE_UNITS } = {}) {
  return [
    {
      id: 'app.boot',
      enabled: (session) => !session.boot.running,
      async run(session) {
        session.boot.running = true
        session.boot.error = null
        try {
          const units = await loadUnits()
          session.units = summarizeUnits(units)
          session.boot.total = session.units.length
          session.boot.checked = session.units.length
          session.boot.done = true
          return { total: session.boot.total }
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error)
          session.boot.done = false
          session.boot.error = { message }
          throw new CommandError('boot-failed', message)
        } finally {
          session.boot.running = false
        }
      },
    },
  ]
}
