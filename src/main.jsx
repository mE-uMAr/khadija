import { createRoot } from 'react-dom/client'
import '@fontsource/bagel-fat-one/latin-400.css'
import '@fontsource/grandstander/latin-700.css'
import './style.css'
import App from './App.jsx'

// The name is sized to fit its font exactly, so wait for it (up to 8s) before the letters drop in.
const fonts = Promise.all([document.fonts.load('40px "Bagel Fat One"'), document.fonts.load('700 20px "Grandstander"')])
const patience = new Promise((r) => setTimeout(r, 8000))
Promise.race([fonts, patience]).catch(() => {}).then(() => {
  createRoot(document.getElementById('root')).render(<App />)
})
