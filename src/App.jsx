import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Hero from './scenes/Hero.jsx'
import Planet from './scenes/Planet.jsx'
import Cake from './scenes/Cake.jsx'
import Balloons from './scenes/Balloons.jsx'
import Letter from './scenes/Letter.jsx'
import Stars from './scenes/Stars.jsx'
import Reveal from './Reveal.jsx'
import Garden from './scenes/Garden.jsx'
import Confetti from './Confetti.jsx'
import { setMuted } from './sound.js'

export default function App() {
  const [quiet, setQuiet] = useState(false)
  const toggle = () => { setMuted(!quiet); setQuiet(!quiet) }
  return (
    <MotionConfig reducedMotion="user">
      <button className="sound" onClick={toggle} aria-pressed={quiet} aria-label="Mute sounds">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M7 15h7l9-8v26l-9-8H7z" fill="currentColor" />
          {quiet
            ? <path d="M28 16l8 8m0-8l-8 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            : <path d="M28 14c3 3 3 9 0 12m4-16c6 5 6 15 0 20" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />}
        </svg>
      </button>
      <main>
        <Hero />
        <Planet />
        <Reveal shape="circle">
          <Balloons />
          <Cake />
        </Reveal>
        <Reveal shape="star">
          <Letter />
          <Stars />
        </Reveal>
        <Garden />
      </main>
      <Confetti />
    </MotionConfig>
  )
}
