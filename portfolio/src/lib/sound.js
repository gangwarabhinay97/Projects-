// All sounds are made in the browser, so there are no audio files to load.
let ctx, master, muted = false
const ready = () => {
  if (!ctx) {
    const A = window.AudioContext || window.webkitAudioContext
    if (!A) return null
    ctx = new A(); master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}
const noise = (sec) => { const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; return s }
const env = (peak, a, hold, r, at) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(peak, at + a); g.gain.setValueAtTime(peak, at + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, at + a + hold + r); g.connect(master); return g }
const tone = (f0, f1, peak, a, hold, r, at, type = 'sine') => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + a + hold + r); o.connect(env(peak, a, hold, r, at)); o.start(at); o.stop(at + a + hold + r + 0.05) }
const hiss = (freq, q, peak, a, hold, r, at, type = 'bandpass') => { const n = noise(a + hold + r + 0.1), f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; n.connect(f).connect(env(peak, a, hold, r, at)); n.start(at); return f }

const play = {
  press() { const t = ctx.currentTime; hiss(2200, 1, 0.18, 0.002, 0, 0.05, t); tone(180, 90, 0.25, 0.003, 0, 0.09, t) },
  relay() { const t = ctx.currentTime; tone(95, 48, 0.5, 0.004, 0.01, 0.22, t); hiss(1500, 0.8, 0.12, 0.002, 0, 0.08, t) },
  rise() { const t = ctx.currentTime; const f = hiss(300, 1.2, 0.14, 1.3, 0.05, 0.12, t); f.frequency.exponentialRampToValueAtTime(3400, t + 1.35); tone(55, 130, 0.16, 1.2, 0.1, 0.1, t, 'triangle') },
  hit() { const t = ctx.currentTime; tone(120, 34, 0.95, 0.004, 0.08, 1.5, t); tone(58, 55, 0.3, 0.02, 0.5, 2.2, t, 'triangle'); hiss(5200, 0.4, 0.14, 0.003, 0.02, 0.7, t, 'highpass') },
  crowd() { const t = ctx.currentTime; hiss(780, 0.7, 0.13, 0.9, 1.3, 2.6, t); hiss(1700, 1.1, 0.06, 0.6, 1, 2.2, t + 0.1) },
  tick() { const t = ctx.currentTime; hiss(1900, 2, 0.06, 0.001, 0, 0.035, t) },
}
export const sound = (name) => { if (muted || !ready()) return; try { play[name]?.() } catch { /* audio is optional */ } }
export const setMuted = (m) => { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.05) }
