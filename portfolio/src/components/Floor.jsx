import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { floor } from '../content.js'
import Reveal from './Reveal.jsx'

export default function Floor() {
  const ref = useRef(null)
  const down = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current, x = e.clientX, s = el.scrollLeft; let v = 0, lx = x
    const move = (m) => { el.classList.add('dragging'); el.scrollLeft = s - (m.clientX - x); v = m.clientX - lx; lx = m.clientX }
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); el.classList.remove('dragging'); const glide = () => { if (Math.abs(v) < 0.5) return; el.scrollLeft -= v; v *= 0.94; requestAnimationFrame(glide) }; glide() }
    addEventListener('pointermove', move); addEventListener('pointerup', up)
  }
  const step = (d) => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section id="floor" data-cue="On the floor" className="relative overflow-hidden bg-house py-24 sm:py-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <Reveal><h2 className="h-lg">On the floor with E-Cell</h2><p className="mt-4 max-w-[52ch] text-white/80">Full halls, tired feet, good days. Photos from events run or hosted by E-Cell ABESEC.</p></Reveal>
        <div className="flex gap-2"><button onClick={() => step(-1)} aria-label="Previous photos" className="btn btn-line !px-4"><ArrowLeft /></button><button onClick={() => step(1)} aria-label="Next photos" className="btn btn-line !px-4"><ArrowRight /></button></div>
      </div>
      <div ref={ref} onPointerDown={down} tabIndex={0} role="group" aria-label="Event photos" className="strip mt-12 flex items-start gap-4 overflow-x-auto strip-pad">
        {floor.map((f, i) => (
          <figure key={f.src} className={`shrink-0 ${i % 3 === 1 ? 'mt-14' : ''}`}>
            <img src={f.src} width={f.w} height={f.h} alt={f.alt} loading="lazy" decoding="async" draggable="false" className="h-[clamp(230px,52svh,540px)] w-auto max-w-[86vw] rounded-md object-cover select-none" />
            <figcaption className="mt-3"><span className="font-display text-3xl font-black leading-none">{f.title}</span><span className="block text-white/75">{f.note}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
