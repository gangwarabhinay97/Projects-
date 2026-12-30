import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { setMuted, sound } from './sound.js'

// Notes and empty slots show while editing, and disappear on the published site.
export const DRAFTS = import.meta.env.DEV ? !new URLSearchParams(location.search).has('clean') : import.meta.env.VITE_SHOW_DRAFTS === 'true'
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches

const Ctx = createContext(null)
export const useShow = () => useContext(Ctx)

export function ShowProvider({ children }) {
  const seen = (() => { try { return sessionStorage.getItem('show-seen') === '1' } catch { return false } })()
  // waiting -> running -> open
  const [phase, setPhase] = useState(REDUCED || seen || location.hash.length > 1 ? 'open' : 'waiting')
  const [muted, mute] = useState(false)
  const [webgl, setWebgl] = useState(true)
  const lenis = useRef(null)
  const introStart = useRef(0)

  useEffect(() => {
    if (REDUCED) return
    const l = (lenis.current = new Lenis({ lerp: 0.11, anchors: false }))
    let id; const loop = (t) => { l.raf(t); id = requestAnimationFrame(loop) }; id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); l.destroy(); lenis.current = null }
  }, [])
  useEffect(() => {
    if (phase !== 'open') { lenis.current?.stop(); document.documentElement.style.overflow = 'hidden'; if (phase === 'waiting') window.scrollTo(0, 0) }
    else { lenis.current?.start(); document.documentElement.style.overflow = ''; try { sessionStorage.setItem('show-seen', '1') } catch { /* private mode */ } }
  }, [phase])
  useEffect(() => {
    if (location.hash.length > 1) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 300)
  }, [])

  const scrollTo = useCallback((target, offset = 0) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY + offset
    if (lenis.current) lenis.current.scrollTo(y, { duration: Math.min(2.4, 1 + Math.abs(y - window.scrollY) / 9000), easing: (t) => 1 - Math.pow(1 - t, 4), force: true })
    else window.scrollTo(0, y)
  }, [])
  const go = useCallback(() => { sound('press'); introStart.current = performance.now(); setPhase('running') }, [])
  const open = useCallback(() => setPhase('open'), [])
  const replay = useCallback(() => { window.scrollTo(0, 0); lenis.current?.scrollTo(0, { immediate: true, force: true }); setPhase('waiting') }, [])
  const toggleSound = useCallback(() => mute((m) => { setMuted(!m); return !m }), [])

  const value = useMemo(() => ({ phase, go, open, replay, muted, toggleSound, scrollTo, introStart, webgl, setWebgl, lenis }), [phase, go, open, replay, muted, toggleSound, scrollTo, webgl])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const Tape = ({ children, className = '' }) => (DRAFTS && children ? <span className={`tape ${className}`}>{children}</span> : null)
