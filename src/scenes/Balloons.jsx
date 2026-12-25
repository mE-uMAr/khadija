import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import Goat from '../Goat.jsx'
import { confetti } from '../Confetti.jsx'
import { wishes } from '../config.js'
import { pop, bleat } from '../sound.js'

const COLORS = ['#F0442C', '#FFC634', '#FF9DBF', '#2FA566', '#FFF7E8', '#FF8A2B', '#8CCBF2', '#F0442C']
const GOAT = 7 // last, so nothing floats in front: this balloon is carrying someone
const items = [...wishes.slice(0, GOAT), null, ...wishes.slice(GOAT, 7)]

const Balloon = ({ c }) => (
  <svg viewBox="0 0 100 190" aria-hidden="true">
    <path d="M50 122c-14 20 14 36 0 66" fill="none" stroke="#FFF7E8" strokeWidth="3" strokeLinecap="round" />
    <path d="M42 126l8-14 8 14z" fill={c} />
    <path d="M50 4c28 0 44 22 44 50 0 32-26 64-44 64S6 86 6 54C6 26 22 4 50 4z" fill={c} />
    <path d="M24 48c1-14 8-23 18-26" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="7" strokeLinecap="round" />
  </svg>
)

export default function Balloons() {
  const root = useRef(null)
  const [gone, setGone] = useState({})
  const count = Object.keys(gone).length

  const burst = (e, i) => {
    const r = e.currentTarget.getBoundingClientRect()
    confetti(r.left + r.width / 2, r.top + r.height * 0.32, 26)
    pop(i)
    let fall = 0
    if (i === GOAT) {
      const g = e.currentTarget.parentNode.querySelector('.passenger').getBoundingClientRect()
      fall = root.current.getBoundingClientRect().bottom - g.bottom - 6
      setTimeout(bleat, 120)
    }
    setGone((s) => ({ ...s, [i]: { fall } }))
  }

  return (
    <section className="balloons" ref={root}>
      <h2>{count === 0 ? 'pop them' : count < items.length ? `${items.length - count} left` : 'all yours'}</h2>
      <motion.div className="sky" initial="down" whileInView="up" viewport={{ once: true, amount: 0.3 }}>
        {items.map((w, i) => (
          <motion.div key={i} className="slot" variants={{ down: { y: '100svh' }, up: { y: 0 } }}
            transition={{ type: 'spring', stiffness: 45, damping: 11, delay: i * 0.09 }}>
            <div className="float" style={{ animationDelay: `${-i * 0.83}s`, animationPlayState: gone[i] ? 'paused' : 'running' }}>
              {!gone[i] && (
                <motion.button className="balloon" whileHover={{ scale: 1.08, rotate: i % 2 ? 5 : -5 }} whileTap={{ scale: 1.2 }} onClick={(e) => burst(e, i)} aria-label={`Pop balloon ${i + 1}`}>
                  <Balloon c={COLORS[i]} />
                </motion.button>
              )}
              {i === GOAT
                ? <motion.div className="passenger" animate={gone[i] ? { y: gone[i].fall, rotate: [0, 200, 360] } : { rotate: 0 }} transition={gone[i] ? { y: { type: 'spring', stiffness: 90, damping: 9 }, rotate: { duration: 0.6 } } : undefined}><Goat wear="shades" /></motion.div>
                : gone[i] && <motion.p initial={{ scale: 0, rotate: -25 }} animate={{ scale: 1, rotate: i % 2 ? 4 : -5 }} transition={{ type: 'spring', stiffness: 380, damping: 11 }} style={{ color: COLORS[i] === '#2FA566' ? '#8CF0B8' : COLORS[i] === '#F0442C' ? '#FFB3A6' : COLORS[i] }}>{w}</motion.p>}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
