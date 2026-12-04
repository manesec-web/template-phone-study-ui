import { CommandError } from '../engine/errors.js'
import { aspectName } from '../study/sample-data.js'
import { gradeAnswer, revealAfterFor } from '../study/quiz.js'

function resetAnswer(session) {
  session.answer = { input: '', wrong: 0, revealed: false, verdict: null }
}

function advanceItem(session) {
  if (session.index >= session.items.length - 1) {
    session.finished = true
    return { finished: true }
  }
  session.index += 1
  resetAnswer(session)
  return { finished: false, index: session.index }
}

function evaluate(session, { auto = false } = {}) {
  const item = session.items[session.index]
  if (!item) {
    throw new CommandError('quiz-no-item', 'No active quiz item')
  }
  const ok = gradeAnswer(session.answer.input, item.target.term, item.target.reading)
  if (ok) {
    session.results.correct += 1
    const next = advanceItem(session)
    return { status: 'correct', ...next }
  }
  if (auto) {
    return { status: null }
  }
  session.answer.wrong += 1
  session.answer.verdict = 'wrong'
  const limit = revealAfterFor(session.settings.quiz)
  if (session.answer.wrong >= limit) {
    session.answer.revealed = true
    session.results.wrong += 1
    session.results.misses.push({
      id: item.id,
      term: item.source.term,
      aspectName: aspectName(item.targetAspect),
      answer: item.target.term,
    })
    return { status: 'revealed', wrong: session.answer.wrong }
  }
  return { status: 'wrong', wrong: session.answer.wrong }
}

export function specs() {
  return [
    {
      id: 'quiz.input',
      params: ['op'],
      enabled: (session) =>
        session.items.length > 0 && !session.finished && !session.answer.revealed,
      run(session, { op, text = '' }) {
        if (op === 'append') {
          session.answer.input += String(text)
        } else if (op === 'backspace') {
          session.answer.input = session.answer.input.slice(0, -1)
        } else {
          throw new CommandError('invalid-params', `Unknown quiz.input op: ${op}`)
        }
        session.answer.verdict = null
        if (session.settings.quiz.autoSubmit) {
          return evaluate(session, { auto: true })
        }
        return { input: session.answer.input }
      },
    },
    {
      id: 'quiz.submit',
      enabled: (session) =>
        session.items.length > 0 && !session.finished && !session.answer.revealed,
      run(session) {
        if (session.answer.input.trim() === '') {
          throw new CommandError('invalid-params', 'Empty quiz answer')
        }
        return evaluate(session, { auto: false })
      },
    },
    {
      id: 'quiz.advance',
      enabled: (session) =>
        session.items.length > 0 && !session.finished && session.answer.revealed,
      run(session) {
        return advanceItem(session)
      },
    },
  ]
}
