// Session state. Plain data only; commands perform all transitions.
import { defaultSettings } from '../study/settings.js'
import { createResults } from '../study/results.js'

export const SCREENS = [
  'loading',
  'home',
  'picker',
  'reader',
  'toc',
  'card',
  'quiz',
  'settings',
  'showcase',
]

export const MODES = ['reader', 'card', 'quiz']

export function createSession() {
  return {
    screen: 'loading',
    mode: 'reader',
    boot: {
      checked: 0,
      total: 0,
      done: false,
      error: null,
      running: false,
    },
    units: [],
    settings: defaultSettings(),
    theme: { value: 'light', source: 'system' },
    items: [],
    index: 0,
    flipped: false,
    answer: { input: '', wrong: 0, revealed: false, verdict: null },
    results: createResults(),
    finished: false,
    lastCopiedUrl: null,
  }
}
