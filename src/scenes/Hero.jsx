import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Goat from '../Goat.jsx'
import { me } from '../config.js'
import { pop, bleat } from '../sound.js'

const COLORS = ['#F0442C', '#2B5FD9', '#1F8A54', '#FF7FAE', '#231A35', '#FFF7E8']
const START = [0, 1, 3, 2, 0, 5, 1]
// where the eyes sit on each letter, in em from the letter's left / top
const EYES = { K: [0.1, 0.2], H: [0.13, 0.27], A: [0.17, 0.27], D: [0.1, 0.13], I: [0.02, 0.12], J: [0.25, 0.13] }
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function Letter({ ch, i, canDrag }) {
  const [color, setColor] = useState(START[i % START.length])
  const [spin, setSpin] = useState(0)
  const [ex, ey] = EYES[ch] ?? [0.15, 0.2]
  const poke = () => { setColor((c) => (c + 1) % COLORS.length); setSpin((s) => s + (i % 2 ? -360 : 360)); pop(i) }
  return (
    <motion.span
      className="letter"
      style={{ color: COLORS[color] }}
      initial={{ y: '-130vh', rotate: i % 2 ? 40 : -40 }}
      animate={{ y: 0, rotate: spin + [-5, 3, -3, 5, -4, 4, -3][i % 7] }}
      transition={{ y: { type: 'spring', stiffness: 170, damping: 13, delay: 0.1 + i * 0.09 }, rotate: { type: 'spring', stiffness: 140, damping: 11, delay: spin ? 0 : 0.1 + i * 0.09 } }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scaleY: 0.72, scaleX: 1.18 }}
      drag={canDrag} dragSnapToOrigin dragElastic={0.6} dragTransition={{ bounceStiffness: 420, bounceDamping: 13 }}
      onTap={poke}
    >
      {ch}
      <span className="eyes" style={{ left: `${ex}em`, top: `${ey}em`, animationDelay: `${-i * 0.77}s` }}>
        <i><b /></i><i><b /></i>
      </span>
    </motion.span>
  )
}

export default function Hero() {
  const root = useRef(null), goat = useRef(null), flip = useRef(null), row = useRef(null)
  const boost = useRef(false)
  const [canDrag] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)

  useEffect(() => {
    const el = root.current, tiles = [...row.current.children], pupils = [...el.querySelectorAll('.eyes b')]
    let spots = [], raf = 0, seen = true, mouse = null, mouseAt = -1e9
    const measure = () => {
      spots = tiles.map((t) => [t.offsetLeft + t.offsetWidth / 2, t.offsetTop])
    }
    let from = 0, to = 0, dir = 1, t0 = performance.now() + 1500, high = false, pos = [0, 0]
    const HOP = 520, REST = 380
    const frame = (now) => {
      raf = seen ? requestAnimationFrame(frame) : 0
      let p = (now - t0) / (high ? 900 : HOP)
      if (p >= 1) {
        if (from !== to || high) {
          tiles[to].animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14,.7)' }, { transform: 'scale(.95,1.1)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' })
        }
        from = to
        if (to + dir < 0 || to + dir >= tiles.length) dir = -dir
        high = boost.current; boost.current = false
        if (!high) to += dir
        t0 = now + (high ? 0 : REST); p = 0
        if (calm()) t0 = Infinity
      }
      p = Math.max(0, p) || 0
      const a = spots[from], b = spots[to], lift = 4 * p * (1 - p) * goat.current.offsetHeight * (high ? 1.3 : 0.45)
      pos = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - lift]
      goat.current.style.transform = `translate(${pos[0]}px, ${pos[1]}px) translate(-50%, -96%)`
      flip.current.style.transform = `scaleX(${dir}) rotate(${high ? p * 360 : (p - 0.5) * (p > 0 ? 22 : 0)}deg)`
      // eyes watch the mouse, and go back to watching the goat when it stops
      const box = row.current.offsetParent.getBoundingClientRect()
      const look = now - mouseAt < 1800 ? mouse : [box.left + pos[0], box.top + pos[1] - goat.current.offsetHeight / 2]
      const rects = pupils.map((e) => e.parentNode.getBoundingClientRect())
      rects.forEach((r, i) => {
        const x = look[0] - r.left - r.width / 2, y = look[1] - r.top - r.height / 2, d = Math.hypot(x, y) || 1
        const m = Math.min(1, d / 60) * 42
        pupils[i].style.transform = `translate(${(x / d) * m}%, ${(y / d) * m}%)`
      })
    }
    const move = (e) => { mouse = [e.clientX, e.clientY]; mouseAt = performance.now() }
    measure()
    document.fonts.ready.then(measure)
    const ro = new ResizeObserver(measure); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { t0 = Math.max(t0, performance.now()); raf = requestAnimationFrame(frame) } })
    io.observe(el)
    raf = requestAnimationFrame(frame)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', move, { passive: true })
    return () => { cancelAnimationFrame(raf); seen = false; ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerdown', move) }
  }, [])

  const letters = [...me.first]
  const cut = Math.floor(letters.length / 2)
  return (
    <section className="hero" ref={root}>
      <h1 aria-label={`${me.first} ${me.last}`}>
        <span className="first" aria-hidden="true">
          <span className="half a">{letters.slice(0, cut).map((c, i) => <Letter key={i} ch={c} i={i} canDrag={canDrag} />)}</span>
          <span className="half b">{letters.slice(cut).map((c, i) => <Letter key={i} ch={c} i={i + cut} canDrag={canDrag} />)}</span>
        </span>
        <span className="last" aria-hidden="true">
          <span className="keys" ref={row}>{[...me.last].map((c, i) => <span key={i}>{c}</span>)}</span>
          <span className="hopper" ref={goat} onClick={() => { boost.current = true; bleat() }}>
            <span ref={flip}><Goat /></span>
          </span>
        </span>
      </h1>
      <svg className="down" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14l12 12 12-12" fill="none" stroke="#231A35" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </section>
  )
}
