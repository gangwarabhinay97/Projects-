import { useEffect, useState } from 'react'
import { useShow } from '../lib/show.jsx'
import { sound } from '../lib/sound.js'

// Carries the GO button through the page: each press runs the next cue.
export default function NextCue() {
  const { phase, scrollTo } = useShow()
  const [next, setNext] = useState(null)
  useEffect(() => {
    let id = 0
    const read = () => { id = 0; const el = [...document.querySelectorAll('[data-cue]')].find((e) => e.getBoundingClientRect().top > innerHeight * 0.3); const at = document.elementsFromPoint(innerWidth / 2, innerHeight / 2).find((e) => e.closest?.('main > section'))?.closest('main > section'); setNext(el ? { el, label: el.dataset.cue, full: ['top', 'events'].includes(at?.id) } : null) }
    const on = () => { id ||= requestAnimationFrame(read) }
    read(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { cancelAnimationFrame(id); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  const on = phase === 'open' && next
  return (
    <button onClick={() => { sound('press'); next && scrollTo(next.el) }} tabIndex={on ? 0 : -1} aria-label={next ? `Go to ${next.label}` : 'End'}
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full bg-[#1b181c] py-2 pl-2 pr-2 text-left text-white shadow-[0_8px_30px_rgb(0_0_0/.45)] transition-all duration-500 sm:bottom-6 sm:right-6 ${next?.full ? 'sm:pl-5' : ''} ${on ? 'opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <span className={`hidden leading-tight ${next?.full ? 'sm:block' : ''}`}><span className="block text-[13px] text-white/65">Next cue</span><span className="block max-w-44 truncate font-semibold">{next?.label}</span></span>
      <span className="go h-12 w-12 text-2xl !shadow-none">GO</span>
    </button>
  )
}
