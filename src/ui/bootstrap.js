// App startup coordinator: runs app.boot, restores settings, opens home.
export async function bootstrap(store) {
  const res = await store.send('app.boot')
  if (!res.ok) return res
  const settingsStorage = store.deps?.settingsStorage
  if (settingsStorage) {
    store.session.settings = settingsStorage.load()
  }
  return store.send('nav.go', { screen: 'home' })
}
