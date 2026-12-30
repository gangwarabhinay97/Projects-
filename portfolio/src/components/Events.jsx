import { useEffect, useRef } from 'react'
import { events } from '../content.js'
import { Tape, useShow } from '../lib/show.jsx'
import { drawArt } from '../stage/wallArt.js'
import Reveal from './Reveal.jsx'

function FlatPoster({ e }) {
  const ref = useRef(null)
  useEffect(() => { if (!e.photo && ref.current) drawArt(e.art, ref.current) }, [e])
  return e.photo ? <img src={e.photo} alt="" className="mb-8 aspect-[2/1] w-full max-w-3xl object-cover" /> : <canvas ref={ref} className="mb-8 w-full max-w-3xl" />
}

export default function Events() {
  const { webgl } = useShow()
  return (
    <section id="events" data-stage aria-labelledby="events-h">
      <h2 id="events-h" className="sr-only">Events</h2>
      {events.map((e) => (
        <article key={e.id} id={`event-${e.id}`} data-cue={e.name} className="relative min-h-[150svh]">
          <div className={`flex min-h-svh flex-col justify-end ${webgl ? 'sticky top-0' : ''} lg:justify-center`}>
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-house from-15% via-house/80 via-45% to-transparent to-65% lg:bg-gradient-to-r lg:from-house/95 lg:from-5% lg:via-house/70 lg:via-32% lg:to-60%" />
            <div className="wrap pb-24 pt-24 lg:pb-16">
              <Reveal className="max-w-[31rem]">
                {!webgl && <FlatPoster e={e} />}
                <h3 className={`h-lg max-sm:text-[2.6rem] ${e.name.length > 24 ? 'lg:!text-[clamp(2.6rem,3.9vw,4rem)]' : ''}`}>{e.name}</h3>
                <p className="mt-3 text-xl font-semibold leading-snug text-balance sm:mt-4">{e.line}</p>
                <p className="mt-4 text-white/85">{e.story}</p>
                <h4 className="mt-4 text-[15px] sm:mt-6 font-bold text-white/65">What I handled</h4>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                  {e.did.map((d) => <li key={d} className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full" style={{ background: e.lights[0] }} />{d}</li>)}
                </ul>
                <Tape className="mt-6">{e.todo}</Tape>
              </Reveal>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
