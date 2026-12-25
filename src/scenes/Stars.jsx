import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Goat from '../Goat.jsx'
import { confetti } from '../Confetti.jsx'
import { pop, bleat } from '../sound.js'

// Capricornus, simplified
const S = [[520, 80], [500, 138], [412, 300], [376, 336], [225, 290], [66, 150], [118, 158], [225, 172], [325, 158]]
const LINES = [...S.slice(1).map((s, i) => [S[i], s]), [S[8], S[1]]]
const DUST = Array.from({ length: 70 }, (_, i) => ({ left: `${(i * 61.8) % 100}%`, top: `${(i * 37.7 + (i % 7) * 5) % 100}%`, size: 2 + (i % 4), animationDelay: `${-(i % 13) * 0.4}s` }))
const five = (r) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.5 : r; return `${Math.cos(a) * q},${Math.sin(a) * q}` }).join(' ')

export default function Stars() {
  const svg = useRef(null), litRef = useRef(0), auto = useRef(0)
  const [lit, setLit] = useState(0)
  const done = lit >= S.length
  useEffect(() => () => clearInterval(auto.current), [])

  const next = () => {
    if (litRef.current >= S.length) return
    pop(litRef.current); setLit(++litRef.current)
    if (litRef.current === S.length) {
      clearInterval(auto.current)
      const r = svg.current.getBoundingClientRect()
      setTimeout(() => { bleat(); confetti(r.left + r.width / 2, r.top + r.height / 2, 80) }, 700)
    }
  }
  const touch = (e) => {
    if (done) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
    const [x, y] = S[litRef.current] ?? [1e6, 0]
    if (Math.hypot(p.x - x, p.y - y) < 42) next()
  }
  const help = () => {
    clearInterval(auto.current)
    if (done) { litRef.current = 0; setLit(0) } else auto.current = setInterval(next, 190)
  }

  return (
    <section className="stars">
      {DUST.map(({ size, ...d }, i) => <i key={i} className="dust" style={{ ...d, width: size, height: size }} />)}
      <i className="shooting" /><i className="shooting two" />
      <div className="say">
        <motion.h2 key={done} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 11 }}>{done ? 'Capricorn!' : 'join the stars'}</motion.h2>
        <p>{done ? 'So that is why there is a goat.' : 'follow the one that glows'}</p>
      </div>
      <svg ref={svg} className="map" viewBox="0 0 600 400" onPointerDown={touch} onPointerMove={touch} role="img" aria-label="The Capricorn constellation">
        <rect width="600" height="400" fill="transparent" />
        {done && <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 170, damping: 10, delay: 0.6 }}><Goat wear="party" x="222" y="182" width="135" height="115" /></motion.g>}
        {LINES.slice(0, done ? LINES.length : Math.max(0, lit - 1)).map(([a, b], i) => (
          <motion.path key={i} d={`M${a}L${b}`} stroke="#FFC634" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25, delay: i === LINES.length - 1 ? 0.25 : 0 }} />
        ))}
        {S.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {i === lit && <circle className="ping" r="16" fill="none" stroke="#FFC634" strokeWidth="4" />}
            <motion.polygon points={five(17)} animate={{ scale: i < lit ? 1.25 : i === lit ? 1.15 : 0.7, rotate: i < lit ? 72 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 10 }} fill={i <= lit ? '#FFC634' : '#FFF7E8'} />
          </g>
        ))}
      </svg>
      <button className="chunky light" onClick={help}>{done ? 'again' : 'join them for me'}</button>
    </section>
  )
}
