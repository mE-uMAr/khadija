import { createRoot } from 'react-dom/client'
import '@fontsource/bagel-fat-one/latin-400.css'
import '@fontsource/grandstander/latin-700.css'
import '@fontsource/almendra/latin-400-italic.css'
import '@fontsource/unifrakturmaguntia/latin-400.css'
import './style.css'
import App from './App.jsx'

// The name is sized to fit its font exactly, so wait for it (up to 8s) before the letters drop in.
const fonts = Promise.all([document.fonts.load('40px "Bagel Fat One"'), document.fonts.load('700 20px "Grandstander"')])
// the letter's fonts are only needed later, so fetch them without waiting
document.fonts.load('italic 20px Almendra'); document.fonts.load('40px UnifrakturMaguntia')
const patience = new Promise((r) => setTimeout(r, 8000))
Promise.race([fonts, patience]).catch(() => {}).then(() => {
  createRoot(document.getElementById('root')).render(<App />)
})
