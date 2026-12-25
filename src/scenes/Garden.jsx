import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Goat from '../Goat.jsx'
import { Cloud } from './things.jsx'
import { me } from '../config.js'
import { pop, bleat } from '../sound.js'

const PETALS = ['#F0442C', '#FF7FAE', '#FFC634', '#FFF7E8', '#2B5FD9']
const rand = (a, b) => a + Math.random() * (b - a)
let uid = 0
const make = (x, y) => ({ id: ++uid, x, y, born: performance.now(), petals: 5 + (uid % 4), c: PETALS[uid % 5], h: rand(60, 100), tall: uid % 3 !== 0, lean: rand(-7, 7) })
const size = (y) => 0.55 + ((y - 50) / 45) * 0.75 // further down = closer = bigger

function Flower({ f }) {
  const top = 130 - f.h
  return (
    <motion.svg className="flower" viewBox="0 0 80 130" style={{ left: `${f.x}%`, top: `${f.y}%`, zIndex: Math.round(f.y * 10), '--s': size(f.y), x: '-50%', y: '-100%', originY: 1 }}
      initial={{ scale: 0, rotate: 30 }} animate={{ scale: 1, rotate: f.lean }} exit={{ scaleY: 0, scaleX: 0.5, transition: { duration: 0.18 } }} transition={{ type: 'spring', stiffness: 260, damping: 9 }}>
      <path d={`M40 130V${top}`} stroke="#14633B" strokeWidth="6" />
      <path d="M40 122c-20 0-26-12-28-24 16 0 28 8 28 24zM40 114c18 0 24-10 26-20-14 0-26 6-26 20z" fill="#14633B" />
      {Array.from({ length: f.petals }, (_, i) => (
        <ellipse key={i} cx="40" cy={top - 14} rx={f.tall ? 8 : 11} ry="14" fill={f.c} transform={`rotate(${(i * 360) / f.petals} 40 ${top})`} />
      ))}
      <circle cx="40" cy={top} r="9" fill={f.c === '#FFC634' ? '#F0442C' : '#FFC634'} />
    </motion.svg>
  )
}

export default function Garden() {
  const root = useRef(null), goat = useRef(null), turn = useRef(null), list = useRef([])
  const [flowers, setFlowers] = useState([])
  const [mood, setMood] = useState('idle')
  const [eaten, setEaten] = useState(0)

  const commit = (next) => { list.current = next; setFlowers(next) }
  const plant = (x, y) => {
    commit([...list.current, make(Math.max(5, Math.min(95, x)), Math.max(58, Math.min(95, y)))].slice(-40))
    pop(uid)
  }

  useEffect(() => {
    let raf = 0, last = 0, seen = false, munchUntil = 0, meal = null, now_ = 'idle', planted = false
    const g = { x: 14, y: 80 }
    const set = (m) => { if (m !== now_) { now_ = m; setMood(m) } }
    const place = () => {
      goat.current.style.left = `${g.x}%`; goat.current.style.top = `${g.y}%`
      goat.current.style.zIndex = Math.round(g.y * 10) + 1
      goat.current.style.setProperty('--s', size(g.y))
    }
    const frame = (now) => {
      raf = seen ? requestAnimationFrame(frame) : 0
      const dt = Math.min((now - last) / 1000, 0.05); last = now
      if (meal) {
        if (now < munchUntil) return
        commit(list.current.filter((f) => f.id !== meal)); setEaten((n) => n + 1); meal = null
      }
      const f = list.current.find((f) => now - f.born > 1600)
      if (!f) return set('idle')
      // stop with the mouth, not the belly, at the flower
      const W = root.current.offsetWidth, H = root.current.offsetHeight
      const reach = (goat.current.offsetWidth * 0.42 / W) * 100
      const side = g.x < f.x ? -1 : 1
      const tx = f.x + side * reach, dx = ((tx - g.x) / 100) * W, dy = ((f.y - g.y) / 100) * H, d = Math.hypot(dx, dy)
      const step = Math.max(150, W * 0.2) * dt
      if (d <= step) {
        g.x = tx; g.y = f.y; meal = f.id; munchUntil = now + 900
        turn.current.style.transform = `scaleX(${-side})`; set('munch')
      } else {
        g.x += ((dx / d) * step / W) * 100; g.y += ((dy / d) * step / H) * 100
        if (Math.abs(dx) > 4) turn.current.style.transform = `scaleX(${Math.sign(dx)})`
        set('walk')
      }
      place()
    }
    place()
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (!seen) return
      if (!planted) { planted = true; commit([[34, 66], [52, 84], [70, 64], [86, 88], [61, 93], [22, 92]].map(([x, y]) => make(x, y))) }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    }, { threshold: 0.25 })
    io.observe(root.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  const click = (e) => {
    if (e.target.closest('button, .grazer')) return
    const r = root.current.getBoundingClientRect()
    plant(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
  }
  const name = me.first[0] + me.first.slice(1).toLowerCase()

  return (
    <section className="garden" ref={root} onClick={click}>
      <Cloud className="g-cloud one" aria-hidden="true" /><Cloud className="g-cloud two" aria-hidden="true" />
      <svg className="hills" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90C160 0 330 10 520 80s330 60 480-20v440H0z" fill="#1F8A54" />
        <path d="M0 150c200-70 380 10 560 20s300-60 440-40v370H0z" fill="#2FA566" />
      </svg>
      <h2>{['Happy', 'birthday', name].map((w, k) => (
        <span key={w} className="word">{[...w].map((c, i) => (
          <motion.span key={i} initial={{ y: '120%', rotate: 30, opacity: 0 }} whileInView={{ y: 0, rotate: 0, opacity: 1 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 11, delay: k * 0.18 + i * 0.04 }}>{c}</motion.span>
        ))}</span>
      ))}</h2>
      <AnimatePresence>{flowers.map((f) => <Flower key={f.id} f={f} />)}</AnimatePresence>
      <div className="grazer" ref={goat} onClick={bleat}><div ref={turn}><Goat walking={mood === 'walk'} munching={mood === 'munch'} wear="party" /></div></div>
      <button className="chunky plant" onClick={() => plant(rand(8, 92), rand(60, 86))}>
        {eaten === 0 ? 'plant a flower' : `plant more. he ate ${eaten}`}
      </button>
      {me.from && <p className="from">from {me.from}</p>}
    </section>
  )
}
