export function specs() {
  return [
    {
      id: 'card.flip',
      enabled: (session) => session.items.length > 0 && !session.finished,
      run(session) {
        session.flipped = !session.flipped
        return { flipped: session.flipped }
      },
    },
    {
      id: 'card.next',
      enabled: (session) => session.items.length > 0 && !session.finished,
      run(session) {
        session.index = Math.min(session.items.length - 1, session.index + 1)
        session.flipped = false
        return { index: session.index, flipped: session.flipped }
      },
    },
    {
      id: 'card.prev',
      enabled: (session) => session.items.length > 0 && !session.finished,
      run(session) {
        session.index = Math.max(0, session.index - 1)
        session.flipped = false
        return { index: session.index, flipped: session.flipped }
      },
    },
  ]
}
