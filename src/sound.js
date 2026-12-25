// Tiny synth, no audio files. Browsers only allow sound after a tap or key press.
let ctx, muted = false
export const setMuted = (m) => { muted = m }

const unlock = () => {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  ctx ??= new AC()
  if (ctx.state === 'suspended') ctx.resume()
}
window.addEventListener('pointerup', unlock)
window.addEventListener('keydown', unlock)

const ready = () => ctx && ctx.state === 'running' && !muted

export function pop(note = 0) {
  if (!ready()) return
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain()
  const f = 330 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][note % 8] / 12)
  o.type = 'triangle'
  o.frequency.setValueAtTime(f * 1.6, t)
  o.frequency.exponentialRampToValueAtTime(f, t + 0.06)
  g.gain.setValueAtTime(0.16, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.28)
  o.connect(g).connect(ctx.destination)
  o.start(t); o.stop(t + 0.3)
}

export function puff() {
  if (!ready()) return
  const t = ctx.currentTime, n = ctx.sampleRate * 0.14
  const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = 900; g.gain.value = 0.25
  s.connect(f).connect(g).connect(ctx.destination)
  s.start(t)
}

export function bleat() {
  if (!ready()) return
  const t = ctx.currentTime, len = 0.75
  const o = ctx.createOscillator(), trem = ctx.createOscillator(), depth = ctx.createGain()
  const f = ctx.createBiquadFilter(), g = ctx.createGain(), wob = ctx.createGain()
  o.type = 'sawtooth'
  o.frequency.setValueAtTime(430, t)
  o.frequency.linearRampToValueAtTime(520, t + 0.12)
  o.frequency.linearRampToValueAtTime(390, t + len)
  trem.frequency.value = 11
  depth.gain.value = 28
  trem.connect(depth).connect(o.frequency)
  wob.gain.value = 0.05
  trem.connect(wob).connect(g.gain)
  f.type = 'bandpass'; f.frequency.value = 1250; f.Q.value = 1.4
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(0.13, t + 0.05)
  g.gain.linearRampToValueAtTime(0.09, t + len - 0.15)
  g.gain.linearRampToValueAtTime(0, t + len)
  o.connect(f).connect(g).connect(ctx.destination)
  o.start(t); trem.start(t); o.stop(t + len); trem.stop(t + len)
}
