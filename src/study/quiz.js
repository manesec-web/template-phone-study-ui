// Pure quiz helpers: input normalization, grading, miss countdown, and key grid.
import { shuffleItems } from './items.js'

export const REVEAL_CHOICES = [1, 2, 3, 4, 5]

const FILLER_POOL = 'abcdefghijklmnopqrstuvwxyz'.split('')

export function revealAfterFor(quizSettings) {
  const n = Number(quizSettings?.revealAfter)
  if (Number.isInteger(n) && n >= 1 && n <= 5) return n
  return 3
}

export function normalizeAnswer(text) {
  return String(text ?? '')
    .normalize('NFKC')
    .replace(/\s+/g, '')
    .toLowerCase()
}

export function gradeAnswer(input, expectedTerm, expectedReading) {
  const norm = normalizeAnswer(input)
  if (!norm) return false
  if (norm === normalizeAnswer(expectedTerm)) return true
  if (expectedReading && norm === normalizeAnswer(expectedReading)) return true
  return false
}

export function missHint(wrong, revealAfter) {
  const left = Math.max(0, revealAfter - wrong)
  if (left <= 0) return ''
  return `再答錯 ${left} 題就顯示答案`
}

// Build a 15-key (3x5) virtual keypad containing every unique character of the
// target term (lower-cased) plus random filler keys so the learner can always
// type the answer even without a hardware keyboard.
export function buildQuizKeys(expectedTerm, { size = 15, pool = FILLER_POOL, rng = Math.random } = {}) {
  const chars = [...normalizeAnswer(expectedTerm)]
  const set = new Set(chars)
  const candidates = shuffleItems(pool.filter((ch) => !set.has(ch)), rng)
  for (const ch of candidates) {
    if (set.size >= size) break
    set.add(ch)
  }
  return shuffleItems([...set], rng)
}
