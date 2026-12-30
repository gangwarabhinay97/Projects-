import { Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { hosting as h } from '../content.js'
import { Tape, useShow } from '../lib/show.jsx'
import Reveal from './Reveal.jsx'

function Clip({ f }) {
  const ref = useRef(null), [on, setOn] = useState(false)
  const play = () => { setOn(true); ref.current.play().catch(() => {}); ref.current.focus() }
  return (
    <div className="relative h-full overflow-hidden rounded-lg bg-black">
      <video ref={ref} src={f.clip} poster={f.poster} controls={on} playsInline preload="none" className="h-full w-full object-cover" onEnded={() => setOn(false)} />
      {!on && <button onClick={play} aria-label={`Play the clip: ${f.show}`} className="group absolute inset-0 grid place-items-center bg-house/20"><span className="grid h-20 w-20 place-items-center rounded-full bg-cue transition-transform duration-300 group-hover:scale-115"><Play fill="currentColor" size={30} className="ml-1" /></span></button>}
    </div>
  )
}

export default function Hosting() {
  const { scrollTo } = useShow()
  return (
    <section id="hosting" data-stage data-cue="Hosting" className="relative">
      {/* first screen: the host's own view of the audience */}
      <div className="flex min-h-[135svh] flex-col justify-end">
        <div className="sticky bottom-0 bg-gradient-to-t from-house via-house/70 via-55% to-transparent pb-24 pt-40 sm:pb-14">
          <Reveal className="wrap grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.25fr_1fr] lg:pr-60">
            <h2 className="h-lg max-w-[13ch]">{h.title}</h2>
            <p className="max-w-[46ch] text-lg text-white/90">{h.intro}</p>
          </Reveal>
        </div>
      </div>
      <div className="bg-gradient-to-b from-house to-house/60 pb-[70svh] pt-10">
        <div className="wrap">
          {h.feature && (
            <div className="mb-20 grid gap-4 sm:grid-cols-[1.25fr_1fr] lg:grid-cols-[minmax(0,5fr)_minmax(0,3.4fr)_minmax(0,4.2fr)]">
              <Reveal className="aspect-[4/5] sm:aspect-auto sm:h-[clamp(26rem,82svh,44rem)]"><img src={h.feature.photo} alt={h.feature.alt} width="1200" height="1600" loading="lazy" className="h-full w-full rounded-lg object-cover object-[50%_78%]" /></Reveal>
              <Reveal delay={0.08} className="aspect-[9/14] sm:aspect-auto sm:h-[clamp(26rem,82svh,44rem)]"><Clip f={h.feature} /></Reveal>
              <Reveal delay={0.16} className="mt-4 self-end sm:col-span-2 lg:col-span-1 lg:pl-8"><h3 className="h-lg max-w-[9ch]">{h.feature.title}</h3><p className="mt-5 max-w-[36ch] text-xl font-semibold leading-snug">{h.feature.show}</p><p className="mt-3 max-w-[44ch] text-lg text-white/88">{h.feature.text}</p></Reveal>
            </div>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            {h.shows.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08} as="article" className={`flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-lg ${i ? 'bg-paper text-ink' : 'bg-cue'}`}>
                {s.photo && <img src={s.photo} alt={`${s.name}, on stage`} loading="lazy" className="aspect-[16/9] w-full object-cover" />}
                <div className="flex grow flex-col justify-between gap-10 p-7 sm:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 text-lg font-bold"><span>{s.kind}</span><span>{s.times}</span></div>
                  <div><Tape className="mb-6">{s.todo}</Tape><h3 className="text-[clamp(3.6rem,8.2vw,8rem)]">{s.name}</h3><p className="mt-5 max-w-[48ch] text-lg">{s.text}</p>{s.link && <a href={s.link} target="_blank" rel="noreferrer" className="link mt-5 inline-block font-bold">{s.linkText}</a>}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Reveal><h3 className="h-lg max-w-[12ch]">{h.craftTitle}</h3>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn btn-red mt-8">Book me to host</a></Reveal>
            <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10">{h.craft.map((c, i) => <Reveal as="li" key={c} delay={(i % 4) * 0.05} className="border-t-2 border-white/18 py-4 text-xl font-bold leading-snug">{c}</Reveal>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
