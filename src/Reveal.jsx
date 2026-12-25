import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

// Pins the first scene, then opens the second one through it in a growing circle as you scroll.
export default function Reveal({ children: [under, over] }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const clipPath = useTransform(scrollYProgress, (v) => {
    const t = Math.max(0, Math.min(1, (v - 0.22) / 0.5))
    return t >= 1 ? 'none' : `circle(${(t * t * Math.hypot(innerWidth, innerHeight)) / 2}px at 50% 50%)`
  })
  return (
    <div className="reveal" ref={ref}>
      <div className="pin">{under}</div>
      <motion.div className="pin over" style={{ clipPath }}>{over}</motion.div>
    </div>
  )
}
