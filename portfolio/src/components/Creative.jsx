import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { editTools, editing, videos } from '../content.js'
import { DRAFTS, useShow } from '../lib/show.jsx'
import Reveal from './Reveal.jsx'

const has = (v) => v.src || v.youtube || v.link
function Guides() { // camera framing guides for an empty slot
  return <svg className="absolute inset-0 h-full w-full text-white/35" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.5" ><path vectorEffect="non-scaling-stroke" d="M6 16V6H16M84 6H94V16M94 84V94H84M16 94H6V84M46 50H54M50 47V53" /><path vectorEffect="non-scaling-stroke" strokeDasharray="4 6" d="M33.3 0V100M66.6 0V100M0 33.3H100M0 66.6H100" opacity=".5" /></g></svg>
}
function Clip({ v, onOpen }) {
  const vid = useRef(null), ok = has(v)
  const inner = (
    <>
      <span className={`relative block h-[clamp(300px,54svh,520px)] overflow-hidden rounded-md bg-[#262127] ${v.shape === 'wide' ? 'aspect-video max-w-[86vw]' : 'aspect-[9/16]'}`}>
        {v.src && <video ref={vid} src={v.src} poster={v.poster || undefined} muted loop playsInline preload={v.poster ? 'none' : 'metadata'} className="h-full w-full object-cover" />}
        {!v.src && (v.poster || v.youtube) && <img src={v.poster || `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />}
        {!ok && <><Guides /><span className="absolute inset-0 grid place-items-center p-4 text-center"><span className="tape">Add your video here</span></span></>}
        {ok && <span className="absolute inset-0 grid place-items-center bg-house/25 transition-colors group-hover:bg-transparent"><span className="grid h-20 w-20 place-items-center rounded-full bg-cue transition-transform duration-300 group-hover:scale-115"><Play fill="currentColor" size={30} className="ml-1" /></span></span>}
      </span>
      <span className="mt-3 block w-0 min-w-full font-display text-3xl font-black leading-none">{v.title}</span>
      <span className="mt-1 block w-0 min-w-full text-white/75">{[v.kind, v.role, v.tools].filter(Boolean).join(', ')}</span>
      {v.text && <span className="block w-0 min-w-full text-white/75">{v.text}</span>}
    </>
  )
  return ok
    ? <button className="group shrink-0 text-left" onClick={() => onOpen(v)} onMouseEnter={() => vid.current?.play().catch(() => {})} onMouseLeave={() => vid.current?.pause()} aria-label={`Play ${v.title}`}>{inner}</button>
    : <div className="shrink-0">{inner}</div>
}

export default function Creative() {
  const { scrollTo, lenis } = useShow()
  const [kind, setKind] = useState('All'), [open, setOpen] = useState(null), dlg = useRef(null)
  const list = useMemo(() => videos.filter((v) => has(v) || DRAFTS), [])
  const kinds = ['All', ...new Set(list.map((v) => v.kind))]
  const watch = (v) => { if (!v.src && !v.youtube && v.link) window.open(v.link, '_blank', 'noopener'); else setOpen(v) }
  useEffect(() => { const d = dlg.current; if (!open) return; const l = lenis.current; d.showModal(); l?.stop(); return () => { d.close(); l?.start() } }, [open, lenis])
  return (
    <section id="creative" data-cue="Creative work" className="relative overflow-hidden bg-house py-24 sm:py-36">
      <div className="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal><h2 className="h-xl max-w-[11ch]">Then I cut the film of it.</h2></Reveal>
        <Reveal delay={0.1}><p className="max-w-[46ch] text-lg text-white/88">The event lasts a day. The edit is what people send to their friends. I start with the story, then edit reels, promos and aftermovies that bring the next crowd in.</p><p className="mt-4 max-w-[46ch] text-lg font-semibold">{editTools}</p></Reveal>
      </div>
      {list.length > 0 && (
        <div className="mt-14">
          {kinds.length > 2 && <div className="wrap flex flex-wrap gap-2">{kinds.map((k) => <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`min-h-11 rounded-md px-4 font-bold transition-colors ${kind === k ? 'bg-white text-ink' : 'bg-white/10 hover:bg-white/20'}`}>{k}</button>)}</div>}
          <motion.div layout className="strip mt-7 flex gap-4 overflow-x-auto strip-pad">{list.filter((v) => kind === 'All' || v.kind === kind).map((v) => <Clip key={v.title} v={v} onOpen={watch} />)}</motion.div>
        </div>
      )}
      <div className="wrap mt-20">
        <ul>{editing.map((e, i) => (
          <Reveal as="li" key={e.name} delay={i * 0.04} className="group grid items-center gap-x-10 border-t-2 border-white/14 py-4 transition-colors duration-300 last:border-b-2 hover:bg-cue sm:grid-cols-2 sm:px-0">
            <span className="font-display text-[clamp(3rem,7vw,6.4rem)] font-black leading-[.92] transition-transform duration-500 group-hover:translate-x-5">{e.name}</span><span className="pb-2 text-lg text-white/85 group-hover:text-white sm:pb-0">{e.text}</span>
          </Reveal>))}
        </ul>
        <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn btn-red mt-10">Ask for an edit</a>
      </div>
      <dialog ref={dlg} onClose={() => { if (!dlg.current?.open) setOpen(null) }} onClick={(e) => e.target === dlg.current && setOpen(null)} className="m-auto max-h-[92svh] max-w-[94vw] bg-transparent text-white" aria-label={open?.title}>
        {open && <div className="relative">
          <button onClick={() => setOpen(null)} aria-label="Close video" className="absolute right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full bg-house/80"><X /></button>
          {open.src ? <video src={open.src} poster={open.poster || undefined} controls autoPlay playsInline className="max-h-[86svh] max-w-[94vw]" /> : <iframe title={open.title} src={`https://www.youtube-nocookie.com/embed/${open.youtube}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className={open.shape === 'tall' ? 'aspect-[9/16] h-[84svh]' : 'aspect-video w-[min(94vw,1200px)]'} />}
        </div>}
      </dialog>
    </section>
  )
}
