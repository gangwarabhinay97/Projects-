import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Volume2, VolumeX, X } from 'lucide-react'
import { person } from '../content.js'
import { useShow } from '../lib/show.jsx'

const nav = [['Hosting', '#hosting'], ['Events', '#events'], ['Experience', '#experience'], ['Creative', '#creative'], ['Social', '#social'], ['About', '#about'], ['Contact', '#contact']]

export default function Header() {
  const { phase, muted, toggleSound, scrollTo, lenis } = useShow()
  const [light, setLight] = useState(false), [solid, setSolid] = useState(false), [now, setNow] = useState(''), [menu, setMenu] = useState(false)
  useEffect(() => {
    let id = 0
    const read = () => { id = 0
      const at = [...document.querySelectorAll('main > section')].find((s) => { const r = s.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40 })
      setLight(at?.dataset.tone === 'light')
      setSolid(!!at && at.id !== 'events' && at.id !== 'top' && (!('stage' in at.dataset) || at.getBoundingClientRect().top < -innerHeight * 0.5))
      const mid = innerHeight * 0.4; const m = [...nav].reverse().find(([, h]) => { const e = document.querySelector(h); return e && e.getBoundingClientRect().top <= mid }); setNow(m && scrollY > innerHeight ? m[1] : '')
    }
    const on = () => { id ||= requestAnimationFrame(read) }
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { cancelAnimationFrame(id); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  useEffect(() => {
    if (!menu) return
    lenis.current?.stop(); const k = (e) => e.key === 'Escape' && setMenu(false); addEventListener('keydown', k)
    return () => { lenis.current?.start(); removeEventListener('keydown', k) }
  }, [menu, lenis])
  const jump = (e, h) => { e.preventDefault(); setMenu(false); history.replaceState(null, '', h); setTimeout(() => scrollTo(h), menu ? 60 : 0) }
  const ink = light && !menu
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[opacity,color,background-color] duration-500 ${phase === 'open' ? 'opacity-100' : 'pointer-events-none opacity-0'} ${ink ? 'bg-paper/92 text-ink' : solid ? 'bg-house/90 text-white' : 'text-white'}`} inert={phase !== 'open'}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <a href="#top" onClick={(e) => jump(e, '#top')} className="font-display text-[1.7rem] font-black leading-none">Abhinay Gangwar</a>
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {nav.map(([t, h]) => <a key={h} href={h} onClick={(e) => jump(e, h)} aria-current={now === h} className="link py-2 font-semibold">{t}</a>)}
          </nav>
          <div className="flex items-center gap-1.5">
            <button onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className="grid h-11 w-11 place-items-center">{muted ? <VolumeX size={21} /> : <Volume2 size={21} />}</button>
            <a href="#contact" onClick={(e) => jump(e, '#contact')} className="btn btn-red !hidden !min-h-11 !px-5 sm:!inline-flex">Hire me</a>
            <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} className="grid h-11 w-11 place-items-center lg:hidden">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav aria-label="Menu" className="fixed inset-0 z-[45] flex flex-col justify-end bg-velvet px-5 pb-10 pt-24" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}>
            {nav.map(([t, h], i) => <motion.a key={h} href={h} onClick={(e) => jump(e, h)} className="font-display text-[clamp(3rem,15vw,5rem)] font-black leading-[1.02]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.04 }}>{t}</motion.a>)}
            <a href={`mailto:${person.email}`} className="mt-7 break-all text-lg font-semibold">{person.email}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
