import { specs as bootSpecs } from './boot.js'
import { specs as navSpecs } from './nav.js'
import { specs as themeSpecs } from './theme.js'
import { specs as pickerSpecs } from './picker.js'
import { specs as settingsSpecs } from './settings.js'
import { specs as studySpecs } from './study.js'
import { specs as readerSpecs } from './reader.js'
import { specs as cardSpecs } from './card.js'
import { specs as quizSpecs } from './quiz.js'
import { specs as linkSpecs } from './link.js'

export function allSpecs(deps = {}) {
  return [
    ...bootSpecs(deps),
    ...navSpecs(deps),
    ...themeSpecs(deps),
    ...pickerSpecs(deps),
    ...settingsSpecs(deps),
    ...studySpecs(deps),
    ...readerSpecs(deps),
    ...cardSpecs(deps),
    ...quizSpecs(deps),
    ...linkSpecs(deps),
  ]
}
