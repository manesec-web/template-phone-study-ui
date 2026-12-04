import { CommandError } from '../engine/errors.js'

export function specs() {
  return [
    {
      id: 'reader.next',
      enabled: (session) => session.items.length > 0,
      run(session) {
        session.index = Math.min(session.items.length - 1, session.index + 1)
        return { index: session.index }
      },
    },
    {
      id: 'reader.prev',
      enabled: (session) => session.items.length > 0,
      run(session) {
        session.index = Math.max(0, session.index - 1)
        return { index: session.index }
      },
    },
    {
      id: 'reader.goto',
      params: ['index'],
      enabled: (session) => session.items.length > 0,
      run(session, { index }) {
        if (!Number.isInteger(index) || index < 0 || index >= session.items.length) {
          throw new CommandError('invalid-index', `Index out of range: ${index}`)
        }
        session.index = index
        session.screen = 'reader'
        return { index: session.index }
      },
    },
  ]
}
