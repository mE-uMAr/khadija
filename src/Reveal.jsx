import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

const circle = (t) => `circle(${(t * t * Math.hypot(innerWidth, innerHeight)) / 2}px at 50% 50%)`
const star = (t) => {
  // a five point star only covers the corners once its inner radius does
  const R = t * t * Math.hypot(innerWidth, innerHeight) * 1.35, turn = (1 - t) * 2.4
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? R * 0.5 : R, a = (i * Math.PI) / 5 - Math.PI / 2 + turn
    return `${innerWidth / 2 + Math.cos(a) * r}px ${innerHeight / 2 + Math.sin(a) * r}px`
  })
  return `polygon(${pts})`
}
const SHAPES = { circle, star }

// Pins the first scene, then cuts the second one through it in a growing paper shape as you scroll.
export default function Reveal({ shape, children: [under, over] }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clipPath = useTransform(scrollYProgress, (v) => {
    const t = Math.max(0, Math.min(1, (v - 0.22) / 0.5))
    return t >= 1 ? 'none' : SHAPES[shape](t)
  })
  return (
    <div className="reveal" ref={ref}>
      <div className="pin">{under}</div>
      <motion.div className="pin over" style={{ clipPath }}>{over}</motion.div>
    </div>
  )
}
