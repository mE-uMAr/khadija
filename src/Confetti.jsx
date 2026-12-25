import { useEffect, useRef } from 'react'

const COLORS = ['#F0442C', '#FFC634', '#FF9DBF', '#2B5FD9', '#1F8A54', '#FFF7E8']
let burst = () => {}
export const confetti = (x, y, n) => burst(x, y, n)

// one shared canvas of falling paper scraps; the loop only runs while there are any
export default function Confetti() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    let bits = [], raf = 0, last = 0
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2)
      c.width = innerWidth * r; c.height = innerHeight * r
      g.setTransform(r, 0, 0, r, 0, 0)
    }
    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.04); last = now
      g.clearRect(0, 0, innerWidth, innerHeight)
      bits = bits.filter((b) => b.y < innerHeight + 40)
      for (const b of bits) {
        b.vy += 900 * dt
        b.vy *= 1 - 1.3 * dt; b.vx *= 1 - 1.1 * dt
        b.x += b.vx * dt + Math.sin(now / 260 + b.p) * 0.9
        b.y += b.vy * dt; b.r += b.vr * dt
        g.save()
        g.translate(b.x, b.y); g.rotate(b.r); g.scale(1, Math.cos(now / 170 + b.p))
        g.fillStyle = b.c; g.beginPath()
        if (b.k === 0) g.arc(0, 0, b.s * 0.55, 0, 7)
        else if (b.k === 1) g.rect(-b.s / 2, -b.s / 3, b.s, b.s * 0.66)
        else { g.moveTo(0, -b.s * 0.6); g.lineTo(b.s * 0.6, b.s * 0.5); g.lineTo(-b.s * 0.6, b.s * 0.5) }
        g.fill(); g.restore()
      }
      raf = bits.length ? requestAnimationFrame(frame) : 0
    }
    burst = (x, y, n = 90) => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, v = 350 + Math.random() * 850
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 7, vr: (Math.random() - 0.5) * 12,
          s: 9 + Math.random() * 13, k: i % 3, p: Math.random() * 7, c: COLORS[i % COLORS.length] })
      }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    }
    size()
    addEventListener('resize', size)
    return () => { removeEventListener('resize', size); cancelAnimationFrame(raf); burst = () => {} }
  }, [])
  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
