import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from 'motion/react'
import Goat from '../Goat.jsx'
import { me, birthday } from '../config.js'
import { bleat } from '../sound.js'
import { Tulip, Pine, Tree, House, Mushroom, Snowman, Cactus, Cloud } from './things.jsx'

const { age } = birthday()
const TURNS = 2.4
// [angle, width in planet units, thing]
const LAND = [
  [0, 5, <Tulip />], [9, 4, <Tulip c="#FF7FAE" />], [27, 15, <House />], [47, 13, <Tree />], [62, 7, <Mushroom />],
  [80, 9, <Pine />], [89, 11, <Pine />], [110, 11, <Snowman />], [130, 9, <Pine />], [150, 10, <Cactus />],
  [163, 5, <Tulip c="#FFC634" />], [182, 14, <Tree c="#FFC634" />], [202, 6, <Mushroom />], [212, 9, <Mushroom />],
  [232, 15, <House />], [252, 5, <Tulip />], [260, 5, <Tulip c="#FF7FAE" />], [279, 13, <Tree c="#F0442C" />],
  [299, 10, <Pine />], [317, 10, <Cactus />], [340, 14, <Tree />],
]
const outfit = (y) => (y >= age ? 'party' : y >= 17 ? 'shades' : y >= 12 ? 'headphones' : y >= 5 ? 'backpack' : undefined)

export default function Planet() {
  const ref = useRef(null), stop = useRef(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.0002 })
  const [year, setYear] = useState(0)
  const [walking, setWalking] = useState(false)
  const [jump, setJump] = useState(0)

  useMotionValueEvent(p, 'change', (v) => {
    setYear(Math.min(age, Math.floor(Math.min(1, v / 0.92) * age + 0.001)))
    setWalking(true)
    clearTimeout(stop.current)
    stop.current = setTimeout(() => setWalking(false), 140)
  })

  const spin = useTransform(p, [0, 1], [0, -360 * TURNS])
  const orbit = useTransform(p, [0, 1], [-28, 360 * 2 + 24])
  const sky = useTransform(p, [0, 0.2, 0.3, 0.45, 0.62, 0.74, 0.86, 1], ['#8CCBF2', '#FFB36B', '#2A2A63', '#2A2A63', '#8CCBF2', '#FF9DBF', '#2A2A63', '#F0442C'])
  const ink = useTransform(p, [0, 0.2, 0.3, 0.45, 0.62, 0.74, 0.86, 1], ['#FFF7E8', '#FFF7E8', '#FFC634', '#FFC634', '#FFF7E8', '#FFF7E8', '#FFC634', '#FFF7E8'])
  const grow = useTransform(p, [0, 0.9], [0.55, 1.12])
  const drift = useTransform(p, [0, 1], ['20%', '-140%'])

  return (
    <section className="planet" ref={ref} style={{ height: '620svh' }}>
      <motion.div className="stage" style={{ background: sky }}>
        <motion.div className="orbit" style={{ rotate: orbit }}>
          <svg className="sun" viewBox="0 0 200 200" aria-hidden="true">
            <g className="rays">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M88 34L100 2l12 32z" fill="#FFC634" transform={`rotate(${i * 30} 100 100)`} />)}</g>
            <circle cx="100" cy="100" r="60" fill="#FFC634" />
          </svg>
          <svg className="moon" viewBox="0 0 200 200" aria-hidden="true"><path d="M130 20a84 84 0 1 0 40 130A72 72 0 0 1 130 20z" fill="#FFF7E8" /></svg>
        </motion.div>
        <motion.div className="clouds" style={{ x: drift }} aria-hidden="true">
          {[8, 62, 115, 170].map((l, i) => <Cloud key={l} style={{ left: `${l}%`, top: `${[14, 34, 10, 30][i]}%` }} />)}
        </motion.div>
        <motion.div className="year" style={{ color: ink }}>
          <p>{year === 0 ? '9 January. Hello, world.' : year >= age ? `${age} laps around the sun!` : `lap ${year}`}</p>
          <span className="digits" aria-label={me.born[0] + year}>
            {[...String(me.born[0] + year)].map((d, i) => (
              <motion.span key={i + d} initial={{ y: '-35%', scaleY: 1.3 }} animate={{ y: 0, scaleY: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 14 }}>{d}</motion.span>
            ))}
          </span>
        </motion.div>
        <div className="ball">
          <motion.div className="land" style={{ rotate: spin }}>
            <svg className="ground" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="100" fill="#1F8A54" />
              <circle cx="100" cy="100" r="93" fill="#2FA566" />
              <g fill="#1F8A54">{Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx="100" cy={12 + (i % 3) * 6} rx={3 + (i % 4)} ry="1.300" transform={`rotate(${i * 13.85} 100 100)`} />)}</g>
            </svg>
            {LAND.map(([a, w, thing], i) => (
              <div key={i} className="spoke" style={{ transform: `rotate(${a}deg)` }}><div style={{ width: `${w}%` }}>{thing}</div></div>
            ))}
          </motion.div>
          <motion.div className="walker" style={{ scale: grow }} onClick={() => { setJump((j) => j + 1); bleat() }}>
            <motion.div key={jump} animate={jump ? { y: [0, '-85%', 0], rotate: [0, -14, 0] } : {}} transition={{ duration: 0.62, ease: ['easeOut', 'easeIn'] }}>
              <Goat walking={walking} wear={outfit(year)} />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
