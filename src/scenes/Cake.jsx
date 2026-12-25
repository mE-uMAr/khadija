import { useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Goat from '../Goat.jsx'
import { confetti } from '../Confetti.jsx'
import { birthday } from '../config.js'
import { puff, bleat, pop } from '../sound.js'

const { sleeps, age } = birthday()
const TOP = { x: 300, y: 235, rx: 190, ry: 46 }
const WAX = ['#F0442C', '#2B5FD9', '#FFC634', '#1F8A54']
const drips = (y, amp, x0, x1, n) => {
  const w = (x1 - x0) / n
  let d = ''
  for (let i = n; i > 0; i--) d += `a${w / 2} ${amp[i % amp.length]} 0 0 1 ${-w} 0`
  return `M${x0} ${y - 40}V${y}M${x1} ${y}${d}`
}

// distance from point c to the segment a-b, so quick swipes don't skip flames
const near = (c, a, b) => {
  const dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy
  const t = l ? Math.max(0, Math.min(1, ((c.x - a.x) * dx + (c.y - a.y) * dy) / l)) : 0
  return Math.hypot(c.x - a.x - t * dx, c.y - a.y - t * dy)
}

function Candle({ c, out }) {
  return (
    <g transform={`translate(${c.x} ${c.y})`}>
      <rect x="-6" y="-58" width="12" height="60" rx="3" fill={c.color} />
      <path d="M-6-40l12-9v8l-12 9zM-6-20l12-9v8l-12 9z" fill="#FFF7E8" />
      <path d="M0-58v-8" stroke="#231A35" strokeWidth="2.500" />
      {out
        ? <path className="smoke" d="M0-68c-7-8 7-14 0-22s6-12 0-20" fill="none" stroke="#FFF7E8" strokeWidth="4" strokeLinecap="round" />
        : <g className="flame" style={{ animationDelay: `${-c.i * 0.13}s` }}><path d="M0-94c10 12 12 18 10 24-2 7-18 7-20 0-2-6 2-12 10-24z" fill="#F0442C" /><path d="M0-81c5 6 6 10 5 13-1 4-9 4-10 0-1-3 1-7 5-13z" fill="#FFC634" /></g>}
    </g>
  )
}

export default function Cake() {
  const svg = useRef(null), last = useRef(null), outRef = useRef(new Set())
  const [out, setOut] = useState(new Set())
  const candles = useMemo(() => Array.from({ length: age }, (_, i) => {
    const a = (i / age) * Math.PI * 2 + 0.12
    return { i, x: TOP.x + Math.cos(a) * (TOP.rx - 18), y: TOP.y + Math.sin(a) * (TOP.ry - 6), color: WAX[i % 4] }
  }).sort((a, b) => a.y - b.y), [])
  const done = out.size >= age
  const back = candles.filter((c) => c.y < TOP.y), front = candles.filter((c) => c.y >= TOP.y)

  const snuff = (list) => {
    const fresh = list.filter((c) => !outRef.current.has(c.i))
    if (!fresh.length) return
    fresh.forEach((c) => outRef.current.add(c.i))
    setOut(new Set(outRef.current)); puff()
    if (outRef.current.size >= age) {
      const r = svg.current.getBoundingClientRect()
      setTimeout(() => { bleat(); confetti(r.left + r.width / 2, r.top + r.height * 0.4, 160) }, 350)
    }
  }
  const at = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
  const swipe = (e) => {
    const p = at(e), q = last.current ?? p
    last.current = p
    snuff(candles.filter((c) => near({ x: c.x, y: c.y - 74 }, q, p) < 22))
  }
  const blow = () => candles.forEach((c, k) => setTimeout(() => snuff([c]), k * 45))
  const relight = () => { outRef.current = new Set(); setOut(new Set()); pop(3) }

  return (
    <section className="cake">
      <motion.h2 initial={{ scale: 0.4, rotate: -8 }} whileInView={{ scale: 1, rotate: -2 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 11 }}>
        {done ? 'wish saved' : sleeps === 0 ? 'it is today!' : sleeps === 1 ? 'one sleep to go' : `${sleeps} sleeps to go`}
      </motion.h2>
      <motion.svg ref={svg} viewBox="0 0 600 560" role="img" aria-label={`Birthday cake with ${age} candles`}
        onPointerMove={swipe} onPointerDown={(e) => { last.current = null; swipe(e) }} onPointerLeave={() => { last.current = null }} onPointerUp={() => { last.current = null }}
        initial={{ y: 160, scaleY: 0.6 }} whileInView={{ y: 0, scaleY: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: 'spring', stiffness: 160, damping: 10 }}>
        <defs><clipPath id="hole"><path d="M0-200H600V245H450A150 28 0 0 1 150 245H0z" /></clipPath></defs>
        <ellipse cx="300" cy="512" rx="290" ry="42" fill="#2B5FD9" /><ellipse cx="300" cy="502" rx="290" ry="42" fill="#8CCBF2" />
        <path d="M60 380v110c0 56 480 56 480 0V380z" fill="#F0442C" />
        <ellipse cx="300" cy="380" rx="240" ry="50" fill="#FFF7E8" />
        <path d={drips(384, [30, 48, 24, 40], 60, 540, 11)} fill="#FFF7E8" />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={84 + i * 54} cy={476 + Math.sin((i / 8) * Math.PI) * 38} r="11" fill="#FFC634" />)}
        <path d="M110 235v130c0 50 380 50 380 0V235z" fill="#FFC634" />
        {[150, 225, 300, 375, 450].map((x, i) => <path key={x} transform={`translate(${x} ${[338, 353, 358, 353, 338][i]})`} d="M0 12C-20-2-12-18 0-9 12-18 20-2 0 12z" fill="#F0442C" />)}
        <path d={drips(243, [34, 56, 28, 46, 38], 110, 490, 9)} fill="#fff" />
        <ellipse cx="300" cy="235" rx="190" ry="46" fill="#fff" />
        {done && <ellipse cx="300" cy="243" rx="150" ry="30" fill="#C98A3B" />}
        {back.map((c) => <Candle key={c.i} c={c} out={out.has(c.i)} />)}
        {done && <g clipPath="url(#hole)"><motion.g initial={{ y: 260 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 170, damping: 9, delay: 0.3 }}><Goat wear="party" x="165" y="92" width="270" height="230" /></motion.g></g>}
        {front.map((c) => <Candle key={c.i} c={c} out={out.has(c.i)} />)}
      </motion.svg>
      <button className="chunky" onClick={done ? relight : blow}>{done ? 'light them again' : 'swipe the flames, or blow'}</button>
    </section>
  )
}
