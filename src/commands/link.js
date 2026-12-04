import { CommandError } from '../engine/errors.js'

function defaultCopy(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
  }
  return Promise.resolve()
}

export function specs({
  copyText = defaultCopy,
  getUrl = () => (typeof window !== 'undefined' ? window.location.href.split('?')[0] : ''),
} = {}) {
  return [
    {
      id: 'link.copy',
      async run(session, params = {}) {
        const base = getUrl()
        const query = params?.itemId ? `?item=${encodeURIComponent(params.itemId)}` : ''
        const url = `${base}${query}`
        try {
          await copyText(url)
          session.lastCopiedUrl = url
          return { url }
        } catch (error) {
          throw new CommandError(
            'command-failed',
            error instanceof Error ? error.message : String(error),
          )
        }
      },
    },
  ]
}
