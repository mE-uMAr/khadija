import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { balloonLines } from '../config.js'

const COLORS = ['#F0442C', '#FFC634', '#FF9DBF', '#FFF7E8', '#8CCBF2', '#2FA566']
const KNOT = { x: 340, y: 700 }
// a sunflower spiral packs them evenly; lower balloons are painted last, in front
const BUNCH = Array.from({ length: 21 }, (_, i) => {
  const r = Math.sqrt((i + 0.4) / 21), a = i * 2.4
  return { i, x: KNOT.x + Math.cos(a) * r * 262, y: 268 + Math.sin(a) * r * 200 }
}).sort((a, b) => a.y - b.y)

const Bunch = ({ className, shift, delay }) => (
  <svg className={`bunch ${className}`} viewBox="0 0 680 800" aria-hidden="true">
    {BUNCH.map(({ i, x, y }, k) => (
      <g key={i} className="rise" style={{ transitionDelay: `${delay + k * 0.055}s` }}>
        <g className="sway" style={{ animationDelay: `${-i * 0.7}s`, animationDuration: `${3.4 + (i % 5) * 0.45}s` }}>
          <path d={`M${x} ${y + 76}Q${KNOT.x + (x - KNOT.x) * 0.3} 540 ${KNOT.x} ${KNOT.y}`} fill="none" stroke="#FFF7E8" strokeOpacity=".7" strokeWidth="2.500" />
          <g transform={`translate(${x} ${y}) rotate(${(x - KNOT.x) * 0.06})`}>
            <path d="M-8 82l8-14 8 14z" fill={COLORS[(i + shift) % 6]} />
            <path d="M0-74c36 0 58 28 58 62 0 42-32 86-58 86s-58-44-58-86c0-34 22-62 58-62z" fill={COLORS[(i + shift) % 6]} />
            <path d="M-36-18c1-18 10-30 23-34" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      </g>
    ))}
    <g fill="#F0442C">
      <path d="M340 700c-30-34-74-34-76-8s44 30 76 8c30-34 74-34 76-8s-44 30-76 8z" />
      <path d="M336 702l-34 78 20-8 10 18 14-86zM344 702l34 78-20-8-10 18-14-86z" />
      <circle cx="340" cy="702" r="13" fill="#B92E1A" />
    </g>
  </svg>
)

export default function Balloons() {
  const ref = useRef(null)
  const up = useInView(ref, { once: true, amount: 0.45 })
  return (
    <section className={`balloons ${up ? 'up' : ''}`} ref={ref}>
      <div className="lines">
        {balloonLines.map((line, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: 26 }} animate={up ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: 'easeOut', delay: 0.5 + i * 0.9 }}>{line}</motion.p>
        ))}
      </div>
      <Bunch className="side left" shift={2} delay={0.35} />
      <Bunch className="side right" shift={4} delay={0.5} />
      <Bunch className="mid" shift={0} delay={0} />
    </section>
  )
}
