import { CommandError } from '../engine/errors.js'
import { MODES, SCREENS } from '../engine/session.js'

export function specs() {
  return [
    {
      id: 'nav.go',
      params: ['screen'],
      run(session, { screen, mode }) {
        if (!SCREENS.includes(screen)) {
          throw new CommandError('invalid-params', `Unknown screen: ${screen}`)
        }
        if (mode !== undefined) {
          if (!MODES.includes(mode)) {
            throw new CommandError('invalid-params', `Unknown mode: ${mode}`)
          }
          session.mode = mode
        }
        session.screen = screen
        return { screen: session.screen, mode: session.mode }
      },
    },
  ]
}
