import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import Goat from '../Goat.jsx'
import { confetti } from '../Confetti.jsx'
import { me, letter, birthday } from '../config.js'
import { pop, puff, bleat } from '../sound.js'

const lines = letter(birthday().age)
const spring = { type: 'spring', stiffness: 150, damping: 15 }

export default function Letter() {
  // 0 sealed, 1 flap opens, 2 paper slides out, 3 paper unfolds and can be read
  const [step, setStep] = useState(0)
  const timers = useRef([]), post = useRef(null), sheet = useRef(null)
  // how far the paper must shrink to fit inside the envelope on this screen
  const [fold, setFold] = useState({ scaleX: 0.5, scaleY: 0.3 })
  useLayoutEffect(() => {
    if (step) return
    const fit = () => setFold({ scaleX: (post.current.offsetWidth * 0.86) / sheet.current.offsetWidth, scaleY: (post.current.offsetHeight * 0.72) / sheet.current.offsetHeight })
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [step])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = () => {
    if (step) return
    setStep(1); pop(2)
    timers.current = [
      setTimeout(() => { setStep(2); puff() }, 600),
      setTimeout(() => {
        setStep(3); pop(5)
        const r = post.current.getBoundingClientRect()
        confetti(r.left + r.width / 2, r.top + r.height / 2, 70)
      }, 1350),
      setTimeout(bleat, 2500),
    ]
  }
  const envelope = { animate: { y: step === 3 ? '110svh' : 0 }, transition: { duration: 0.6, ease: 'easeIn' } }
  let n = 0

  return (
    <section className={`letter-scene step${step}`}>
      <motion.h2 animate={{ y: step ? '-60svh' : 0 }} transition={{ duration: 0.5, ease: 'easeIn' }}>you have mail</motion.h2>
      <div className="post" ref={post}>
        <motion.div className="env back" {...envelope} />
        <motion.div className="env flap" initial={false} animate={{ rotateX: step ? 180 : 0, y: envelope.animate.y }} transition={{ rotateX: { duration: 0.55, ease: 'easeInOut' }, y: envelope.transition }} transformTemplate={(_, t) => `perspective(1100px) ${t}`}><i /></motion.div>
        <motion.div className="sheet-box" animate={{ y: step === 2 ? '-62%' : 0 }} transition={spring}>
          <motion.article ref={sheet} className="sheet" initial={false} aria-hidden={step < 3}
            style={{ x: '-50%', y: '-50%' }} animate={step < 3 ? fold : { scaleX: 1, scaleY: 1, rotate: -1 }} transition={spring}>
            {step === 3 && <>
              <motion.div className="reader" initial={{ y: '-60svh' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 130, damping: 11, delay: 0.9 }}><Goat wear="party" /></motion.div>
              {lines.map((line, k) => (
                <p key={k}>{line.split(' ').map((w, i) => (
                  <motion.span key={i} initial={{ opacity: 0, y: 14, rotate: 8 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ ...spring, delay: 0.45 + n++ * 0.055 }}>{w}&nbsp;</motion.span>
                ))}</p>
              ))}
              <motion.p className="sign" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.7 + n * 0.055 }}>{me.from || 'Your friend'}</motion.p>
            </>}
          </motion.article>
        </motion.div>
        <motion.div className="env pocket" {...envelope} />
        <motion.button className="seal" onClick={open} aria-label="Open the letter" tabIndex={step ? -1 : 0} animate={step ? { scale: 0, rotate: 90 } : { scale: 1, rotate: 0 }} transition={{ duration: 0.25 }}>
          <img src="./goat.svg" alt="" draggable="false" />
        </motion.button>
        {!step && <div className="hit" onClick={open} />}
      </div>
    </section>
  )
}
