import { createApp, watch } from 'vue'
import './styles/app.css'
import App from './App.vue'
import { registry } from './engine/registry.js'
import { allSpecs } from './commands/index.js'
import { createStore } from './ui/store.js'
import { bootstrap } from './ui/bootstrap.js'
import { createSettingsStorage } from './storage/settings.js'
import { createThemeStorage } from './storage/theme.js'
import { createScrollGuard } from './ui/scroll-guard.js'
import { createZoomGuard } from './ui/zoom-guard.js'
import { systemTheme, themeState } from './ui/theme.js'
import { applyTheme, watchSystemTheme } from './ui/theme-root.js'

const settingsStorage = createSettingsStorage()
const themeStorage = createThemeStorage()

registry.registerAll(allSpecs({ settingsStorage, themeStorage }))

const store = createStore(registry, { settingsStorage, themeStorage })

// Resolve initial theme before first mount: stored choice wins over OS preference.
const systemQuery =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null
const theme = themeState({
  stored: themeStorage.load(),
  system: systemTheme(systemQuery?.matches ?? false),
})
store.session.theme = theme
applyTheme(document.documentElement, theme.value)

watch(
  () => store.session.theme.value,
  (value) => applyTheme(document.documentElement, value),
)

const stopWatchingSystem = watchSystemTheme(systemQuery, (value) => {
  if (store.session.theme.source !== 'system') return
  store.session.theme = { value, source: 'system' }
})

const app = createApp(App).provide('store', store)
const scrollGuard = createScrollGuard()
scrollGuard.attach()
const zoomGuard = createZoomGuard()
zoomGuard.attach()
app.mount('#app')

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    zoomGuard.detach()
    scrollGuard.detach()
    stopWatchingSystem()
    app.unmount()
  })
}

bootstrap(store)
