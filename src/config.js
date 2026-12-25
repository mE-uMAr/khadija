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

// The lines above the balloons.
export const balloonLines = [
  'Some people make a room lighter just by walking into it.',
  'You are one of them.',
  'May this year be as good to you as you are to others.',
]

// The letter. Each string in body is one paragraph. It is signed with "from" above.
export const letter = {
  greeting: 'My dear friend Khadija,',
  body: [
    'On the ninth day of January, in the year 2005, the world was given one more good soul. I am truly glad that I came to know her.',
    'May this new year of your life be gentle with you. May your worries be few and your blessings many. May the right doors open when you knock, and may you find that the closed ones were only guarding you.',
    'May you be loved as honestly as you love others, and may you never have to make yourself small to be kept.',
    'And should a day come when you forget your own worth, open this letter again. Every word of it will still be true.',
    'Happy birthday, Khadija. May you always be safe, and may you always have a reason to smile.',
  ],
  close: 'With all sincerity,',
}
