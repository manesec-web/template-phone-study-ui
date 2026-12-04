// Completion tally, decade emoji band, and reduced-motion-safe confetti pieces.
export const COMPLETE_TITLE = '恭喜，你已經做完了練習。'

const SCORE_EMOJIS = {
  0: ['💀', '☠️', '😭', '🥲', '🫠'],
  10: ['😭', '😢', '😿', '🥺', '🫥'],
  20: ['😔', '😞', '😩', '😫', '😮‍💨'],
  30: ['😕', '😟', '🙁', '😬', '😓'],
  40: ['😐', '😶', '😑', '🫤', '🤔'],
  50: ['🙂', '😊', '😌', '🌱', '✨'],
  60: ['😁', '😄', '😃', '🌟', '⭐'],
  70: ['🤩', '😎', '🔥', '💪', '🚀'],
  80: ['😍', '🥰', '💖', '💯', '🎯'],
  90: ['🥳', '🎊', '🎉', '🏅', '🏆'],
  100: ['🎉', '🥳', '🎊', '🎆', '🎇', '🏆', '🥇', '👑', '💐', '🎁', '✨', '🌈', '🎈', '🤩', '🙌', '👏', '💖', '💯'],
}

const BOWING_EMOJIS = ['🙇‍♂️', '🙇', '🙇‍♀️']

export function createResults() {
  return {
    correct: 0,
    wrong: 0,
    misses: [],
  }
}

export function accuracy(results) {
  const total = (results?.correct ?? 0) + (results?.wrong ?? 0)
  if (total === 0) return 0
  return Math.round(((results.correct ?? 0) / total) * 100)
}

export function isPerfectScore(percent) {
  return percent === 100
}

export function scoreEmoji(percent, rng = Math.random) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0))
  const band = clamped === 100 ? 100 : Math.floor(clamped / 10) * 10
  const list = SCORE_EMOJIS[band] ?? SCORE_EMOJIS[0]
  return list[Math.floor(rng() * list.length)]
}

export function practiceEmoji(rng = Math.random) {
  return BOWING_EMOJIS[Math.floor(rng() * BOWING_EMOJIS.length)]
}

export function confettiPieces(count = 24, rng = Math.random) {
  const pool = SCORE_EMOJIS[100]
  return Array.from({ length: count }, (_, id) => ({
    id,
    emoji: pool[Math.floor(rng() * pool.length)],
    left: Math.round(rng() * 96 + 2),
    size: Math.round(rng() * 14 + 16),
    delay: Number((rng() * 2.4).toFixed(2)),
    duration: Number((rng() * 2 + 2.8).toFixed(2)),
    drift: Math.round((rng() - 0.5) * 60),
  }))
}
