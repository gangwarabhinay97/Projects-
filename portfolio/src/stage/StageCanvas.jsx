import { useEffect, useRef } from 'react'
import { events, person } from '../content.js'
import { REDUCED, useShow } from '../lib/show.jsx'
import { sound } from '../lib/sound.js'
import { blendLooks, eventLook, looks } from './looks.js'

const ease = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t) }
export const INTRO_END = 8.2

// The opening, called like a real show. Times are in seconds after GO.
export const calls = [
  [0, 'House lights out. Go.'],
  [1.1, 'Stage lights. Go.'],
  [3.1, 'Doors are open. Audience in.'],
  [4.3, 'Screens. Go.'],
  [5.7, 'Stand by, everyone.'],
  [6.3, 'Go.'],
]
const introSounds = [[0.05, 'relay'], ...Array.from({ length: 6 }, (_, i) => [1.15 + i * 0.27, 'relay']), [3.1, 'crowd'], [4.3, 'tick'], [4.95, 'rise'], [6.3, 'hit'], [6.45, 'crowd']]
function introLook(s) {
  const d = looks.dark, h = looks.hero
  const move = ease(s / 7.4)
  const l = blendLooks(d, h, move)
  const blackout = s > 5.72 && s < 6.3
  Object.assign(l, {
    ghost: 1 - ease(s / 0.9), house: 0,
    strike: ease((s - 1.1) / 1.9), rig: blackout ? 0 : s > 6.3 ? 1 + 1.5 * Math.exp(-(s - 6.3) * 2.6) : 0.75,
    crowd: ease((s - 2.8) / 1.5), energy: s > 6.3 ? 1.6 * Math.exp(-(s - 6.3) * 0.9) + 0.5 : 0.25,
    on: blackout ? 0 : ease((s - 4.3) / 1), wall: s < 5.75 ? 'bars' : 'name',
    gain: s > 6.3 ? 1 + 1.3 * Math.exp(-(s - 6.3) * 3) : 0.55, side: s > 6.3 ? 0.8 : 0,
    spread: s > 6.3 ? 0.5 + 0.5 * Math.exp(-(s - 6.3) * 1.2) : 0.05, sweep: s > 6.3 ? 0.16 : 0.02, tilt: s > 6.3 ? 0.42 - 0.7 * Math.exp(-(s - 6.3) * 1.4) : 0.1,
    follow: 0, front: s > 6.3 ? 0.2 : 0, ease: s > 5.6 && s < 6.6 ? 40 : 9,
  })
  return l
}

export default function StageCanvas() {
  const ref = useRef(null)
  const show = useShow()
  const live = useRef(show); live.current = show

  useEffect(() => {
    let stage, raf, dead = false, last = performance.now(), stops = [], played = 0, moved = true, shown = 0
    const small = matchMedia('(max-width: 820px), (pointer: coarse)').matches

    // Each 3D section on the page is a stop. Between stops the camera travels.
    const measure = () => {
      const vh = window.innerHeight, y = window.scrollY
      const box = (id) => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return { top: r.top + y, h: r.height } }
      stops = []
      const hero = box('top'); if (hero) { stops.push({ a: 0, b: hero.h * 0.06, look: looks.hero }, { a: hero.top + hero.h - vh * 1.05, b: hero.top + hero.h - vh * 1.0, look: looks.heroOut }) }
      const hs = box('hosting'); if (hs) stops.push({ a: hs.top - vh * 0.62, b: hs.top - vh * 0.6, look: looks.viaIn }, { a: hs.top - vh * 0.1, b: hs.top + hs.h - vh * 1.05, look: looks.hosting }, { a: hs.top + hs.h - vh * 0.64, b: hs.top + hs.h - vh * 0.62, look: looks.viaOut })
      events.forEach((e, i) => { const b = box('event-' + e.id); if (b) stops.push({ a: b.top - vh * (i ? 0.3 : 0.12), b: b.top + b.h - vh * 1.1, look: eventLook(e.id, i) }) })
      const ab = box('about'); if (ab) stops.push({ a: ab.top - vh * 1.2, b: ab.top + ab.h, look: looks.about })
      const ct = box('contact'); if (ct) stops.push({ a: ct.top - vh * 1.2, b: ct.top + ct.h, look: looks.contact })
      stops.zones = [...document.querySelectorAll('[data-stage]')].map((e) => { const r = e.getBoundingClientRect(); return [r.top + y, r.bottom + y] })
    }
    const lookAtScroll = (y) => {
      let i = 0; while (i < stops.length - 1 && y > stops[i].b) i++
      const s = stops[i]; if (!s) return looks.hero
      if (y >= s.a || i === 0) return s.look
      const p = stops[i - 1], k = ease((y - p.b) / Math.max(1, s.a - p.b))
      return blendLooks(p.look, s.look, k)
    }

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      if (document.hidden) { last = now; return }
      const dt = Math.min(0.1, (now - last) / 1000); last = now
      const { phase, introStart, open } = live.current, y = window.scrollY, vh = window.innerHeight
      let look
      if (phase === 'waiting') { played = 0; look = looks.dark }
      else if (phase === 'running') {
        const s = (now - introStart.current) / 1000
        while (played < introSounds.length && s >= introSounds[played][0]) sound(introSounds[played++][1])
        look = introLook(s); if (s > INTRO_END) open()
      } else {
        // pause the 3D completely while a solid section covers it
        if (!stops.zones?.some(([a, b]) => b > y + 1 && a < y + vh - 1)) { ref.current.style.visibility = 'hidden'; moved = true; return }
        look = lookAtScroll(y)
        if (moved) { look = { ...look, cut: true }; moved = false }
        if (REDUCED && shown && now - shown < 200) return
        shown = now
      }
      ref.current.style.visibility = 'visible'
      stage.frame(look, dt, now / 1000)
    }

    const onResize = () => { measure(); stage?.resize() }
    ;(async () => {
      try {
        const { createStage } = await import('./createStage.js')
        if (dead) return
        stage = await createStage(ref.current, { events, person, small, reduced: REDUCED })
        if (dead) return stage.dispose()
        measure(); raf = requestAnimationFrame(tick)
        ref.current.style.opacity = 1
        // development only: jump the lighting to its final state, and time the GPU
        if (import.meta.env.DEV) window.__stage = {
          settle: () => { for (let i = 0; i < 60; i++) stage.frame({ ...lookAtScroll(window.scrollY), ease: 12 }, 0.05, 20 + i * 0.05) },
          intro: (s) => { for (let i = 0; i < 40; i++) stage.frame({ ...introLook(s), ease: 40 }, 0.03, s) },
          cost: (n = 20) => { const px = new Uint8Array(4), g = stage.gl, sync = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); stage.frame(lookAtScroll(window.scrollY), 0.016, 20); sync(); const t = performance.now(); for (let i = 0; i < n; i++) stage.frame(lookAtScroll(window.scrollY), 0.016, 20 + i * 0.016); sync(); return { msPerFrame: +((performance.now() - t) / n).toFixed(1), calls: stage.info.render.calls } },
        }
      } catch (e) { console.warn('3D stage unavailable, showing the flat version.', e); live.current.setWebgl(false); if (live.current.phase !== 'open') live.current.open() }
    })()
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(measure); ro.observe(document.body)
    return () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); ro.disconnect(); stage?.dispose() }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-0 h-lvh w-full opacity-0 transition-opacity duration-1000" style={{ background: '#050406' }} />
}
