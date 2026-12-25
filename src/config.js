// Everything personal lives here.
export const me = {
  first: 'KHADIJA',
  last: 'TAHIR',
  born: [2005, 1, 9], // year, month, day
  from: '', // optional: your name, shown small at the very end
}

const DAY = 86400000
export function birthday(now = new Date()) {
  const [y, m, d] = me.born
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let next = new Date(today.getFullYear(), m - 1, d)
  if (next < today) next = new Date(today.getFullYear() + 1, m - 1, d)
  const sleeps = Math.round((next - today) / DAY)
  const turning = next.getFullYear() - y
  // close to the day we celebrate the new age, otherwise the current one
  const age = sleeps <= 60 ? turning : turning - 1
  return { sleeps, age }
}

// Seven tiny wishes hiding in the balloons. Keep them to two or three words.
export const wishes = ['soft mornings', 'loud laughs', 'free dessert', 'good hair days', 'green lights', 'extra fries', 'long naps']

// The letter. One string per paragraph.
export const letter = (age) => [
  'Dear Khadija,',
  `Happy birthday! ${age} already looks good on you.`,
  'I hope this year is kind to you. I hope it brings good news, big adventures and the sort of laughing that hurts your stomach.',
  'Thank you for being you. The world is a warmer place with you in it.',
  'Now go and eat too much cake.',
]
