import { useEffect, useRef, useState } from 'react'
import { roles, runSheet } from '../content.js'
import { sound } from '../lib/sound.js'
import GroundPlan from './GroundPlan.jsx'
import Reveal from './Reveal.jsx'

const all = runSheet.flatMap((p) => p.jobs)
export default function Experience() {
  const [on, setOn] = useState(0), list = useRef(null), hover = useRef(false)
  useEffect(() => {
    // the row crossing the middle of the screen lights its zone on the plan
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !hover.current) setOn(+e.target.dataset.i) }), { rootMargin: '-45% 0px -50% 0px' })
    list.current.querySelectorAll('[data-i]').forEach((n) => io.observe(n)); return () => io.disconnect()
  }, [])
  let i = -1
  return (
    <section id="experience" data-tone="light" data-cue="Experience" className="relative bg-paper pb-24 pt-28 text-ink sm:pb-36 sm:pt-40">
      <div className="wrap">
        <Reveal><h2 className="h-xl max-w-[12ch]">I run the whole event, not one part of it.</h2></Reveal>
        <div className="mt-14 grid gap-x-20 gap-y-12 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="hidden lg:block"><div className="sticky top-28"><GroundPlan zone={all[on].zone} /></div></div>
          <div ref={list} onMouseLeave={() => (hover.current = false)}>
            {runSheet.map((p) => (
              <div key={p.phase} className="mb-14 last:mb-0">
                <h3 className="mb-2 font-sans text-xl font-extrabold leading-tight text-velvet">{p.phase}</h3>
                <ul>
                  {p.jobs.map((j) => { const n = ++i, a = on === n; return (
                    <li key={j.name} data-i={n} onMouseEnter={() => { hover.current = true; if (on !== n) { setOn(n); sound('tick') } }} className="grid gap-x-8 gap-y-1 border-t-2 border-ink/12 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
                      <span className={`font-display text-[clamp(2rem,3.5vw,3.1rem)] font-black leading-[.95] transition-colors duration-300 ${a ? 'text-cue' : ''}`}>{j.name}</span>
                      <span className="text-ink/80">{j.text}</span>
                    </li>) })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Reveal className="mt-20 sm:mt-28"><h2 className="h-lg">Where I do it now</h2></Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          {roles.map((r, k) => (
            <Reveal key={r.title} delay={k * 0.06} className={`flex flex-col justify-between gap-10 rounded-lg p-7 sm:p-10 ${k === 0 ? 'bg-ink text-white lg:row-span-2' : 'bg-white'}`}>
              <div><h3 className={k === 0 ? 'h-lg max-w-[11ch]' : 'h-md'}>{r.title}</h3><p className="mt-3 text-lg font-semibold">{r.org}</p><p className={k === 0 ? 'text-white/70' : 'text-ink/70'}>{r.when}</p></div>
              <ul className="space-y-3">{r.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
