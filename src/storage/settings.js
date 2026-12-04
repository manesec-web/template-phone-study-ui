import { APP_CONFIG } from '../config/app.js'
import { defaultSettings, normalizeSettings } from '../study/settings.js'

export const SETTINGS_KEY = `${APP_CONFIG.storagePrefix}-settings`

export function createSettingsStorage({ storage = globalThis.localStorage } = {}) {
  function load() {
    if (!storage) return defaultSettings()
    try {
      const raw = storage.getItem(SETTINGS_KEY)
      if (!raw) return defaultSettings()
      return normalizeSettings(JSON.parse(raw))
    } catch {
      return defaultSettings()
    }
  }

  function save(settings) {
    if (!storage) return false
    try {
      storage.setItem(SETTINGS_KEY, JSON.stringify(settings))
      return true
    } catch {
      return false
    }
  }

  return { key: SETTINGS_KEY, load, save }
}
