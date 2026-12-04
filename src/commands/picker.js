import { CommandError } from '../engine/errors.js'

export function specs({ settingsStorage } = {}) {
  function save(session) {
    settingsStorage?.save(session.settings)
  }

  return [
    {
      id: 'picker.toggleUnit',
      params: ['unit'],
      run(session, { unit }) {
        const entry = session.units.find((u) => u.unit === unit)
        if (!entry) {
          throw new CommandError('invalid-params', `Unknown unit: ${unit}`)
        }
        if (!entry.hasItems) {
          throw new CommandError('unit-empty', `Unit ${unit} has no items`)
        }
        const current = session.settings[session.mode].units
        if (current.includes(unit)) {
          session.settings[session.mode].units = current.filter((n) => n !== unit)
        } else {
          session.settings[session.mode].units = [...current, unit].sort((a, b) => a - b)
        }
        save(session)
        return { units: session.settings[session.mode].units }
      },
    },
    {
      id: 'picker.selectAllUnits',
      run(session) {
        const available = session.units.filter((u) => u.hasItems).map((u) => u.unit)
        const current = session.settings[session.mode].units
        const allSelected = available.length > 0 && available.every((u) => current.includes(u))
        session.settings[session.mode].units = allSelected ? [] : available
        save(session)
        return { units: session.settings[session.mode].units }
      },
    },
  ]
}
