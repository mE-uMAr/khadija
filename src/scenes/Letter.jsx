import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { me, letter } from '../config.js'
import { pop, puff } from '../sound.js'

const drop = { duration: 0.6, ease: 'easeIn' }

// Ink appears word by word, left to right, like a quill crossing the page.
function Ink({ text, className, go, onDone }) {
  const words = text.split(' ')
  return (
    <motion.p className={className} initial="dry" animate={go ? 'wet' : 'dry'} transition={{ staggerChildren: 0.075 }} onAnimationComplete={(v) => v === 'wet' && onDone()}>
      {words.map((w, i) => (
        <motion.span key={i} variants={{ dry: { opacity: 0, clipPath: 'inset(-20% 100% -20% 0)' }, wet: { opacity: 1, clipPath: 'inset(-20% -10% -20% 0)' } }} transition={{ duration: 0.3, ease: 'linear' }}>{w}{i < words.length - 1 ? '\u00a0' : ''}</motion.span>
      ))}
    </motion.p>
  )
}

const Flourish = ({ go }) => (
  <svg className="flourish" viewBox="0 0 300 40" aria-hidden="true">
    <motion.path d="M6 20c40-22 74 22 108 2 14-8 6-22-5-16-12 8 8 30 41 14 33 16 53-6 41-14-11-6-19 8-5 16 34 20 68-24 108-2" fill="none" stroke="#8C2A1C" strokeWidth="2.500" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: go ? 1 : 0 }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
  </svg>
)

export default function Letter() {
  // 0 sealed, 1 flap opens, 2 paper slides out, 3 parchment unrolls
  const [step, setStep] = useState(0)
  const [line, setLine] = useState(-1) // paragraph being written
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = () => {
    if (step) return
    setStep(1); pop(2)
    timers.current = [setTimeout(() => { setStep(2); puff() }, 600), setTimeout(() => setStep(3), 1450), setTimeout(() => setLine(0), 2500)]
  }
  const fall = { animate: { y: step === 3 ? '110svh' : 0 }, transition: drop }
  const all = [...letter.body, letter.close]
  const next = (k) => () => setLine((n) => Math.max(n, k + 1))

  return (
    <section className="letter-scene">
      <motion.h2 animate={{ y: step ? '-70svh' : 0 }} transition={{ duration: 0.5, ease: 'easeIn' }}>a letter for you</motion.h2>
      <div className={`desk ${step === 3 ? 'gone' : ''}`}>
        <div className={`post step${step}`}>
          <motion.div className="env back" {...fall} />
          <motion.div className="env flap" initial={false} animate={{ rotateX: step ? 180 : 0, y: fall.animate.y }} transition={{ rotateX: { duration: 0.55, ease: 'easeInOut' }, y: drop }} transformTemplate={(_, t) => `perspective(1100px) ${t}`}><i /></motion.div>
          <motion.div className="folded" animate={step === 3 ? { y: '-60%', opacity: 0 } : { y: step === 2 ? '-86%' : 0, opacity: 1 }} transition={step === 3 ? { duration: 0.25 } : { type: 'spring', stiffness: 120, damping: 15 }} />
          <motion.div className="env pocket" {...fall} />
          <motion.button className="seal" onClick={open} aria-label="Open the letter" disabled={step > 0} animate={step ? { scale: 0, rotate: 60 } : { scale: 1, rotate: 0 }} transition={{ duration: 0.3 }}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 4c12-4 20 7 30 9s17 12 15 24 6 18 0 29-12 12-19 22-18 6-28 9-19-6-29-9-9-14-15-23-1-18 0-29 6-19 16-22S38 8 50 4z" fill="#A3241A" />
              <circle cx="50" cy="51" r="33" fill="#C23527" />
              <text x="50" y="68" textAnchor="middle" fontSize="50" fill="#7E160E">{me.first[0]}</text>
            </svg>
          </motion.button>
          {!step && <div className="hit" onClick={open} />}
        </div>
      </div>
      {step === 3 && (
        <article className="scroll">
          <div className="roll" />
          <motion.div className="unroll" initial={{ height: 0 }} animate={{ height: 'auto' }} transition={{ duration: 1.7, ease: [0.3, 0, 0.2, 1] }}>
            <div className="parchment">
              <Ink className="dear" text={letter.greeting} go={line >= 0} onDone={next(0)} />
              {all.map((t, k) => <Ink key={k} className={k === 0 ? 'first-par' : k === all.length - 1 ? 'close' : ''} text={t} go={line > k} onDone={next(k + 1)} />)}
              <Ink className="sign" text={me.from || 'Your friend'} go={line > all.length} onDone={next(all.length + 1)} />
              <Flourish go={line > all.length + 1} />
            </div>
          </motion.div>
          <div className="roll" />
        </article>
      )}
    </section>
  )
}
