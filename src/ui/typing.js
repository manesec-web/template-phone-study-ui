// Convert a direct <input> change into sequential quiz.input edits.
export function typingEdits(current, next) {
  if (current === next) return []
  let prefix = 0
  const minLen = Math.min(current.length, next.length)
  while (prefix < minLen && current[prefix] === next[prefix]) {
    prefix += 1
  }
  const edits = []
  for (let i = current.length; i > prefix; i--) {
    edits.push({ op: 'backspace' })
  }
  if (prefix < next.length) {
    edits.push({ op: 'append', text: next.slice(prefix) })
  }
  return edits
}
