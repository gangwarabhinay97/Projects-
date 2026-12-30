import { skills, tools } from '../content.js'
import { Tape } from '../lib/show.jsx'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills" data-tone="light" data-cue="Skills" className="relative bg-paper py-24 text-ink sm:py-36">
      <div className="wrap">
        <Reveal><h2 className="h-lg">What I bring on the day</h2></Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.06}><h3 className="font-sans text-xl font-extrabold leading-tight text-velvet">{s.group}</h3>
              <ul className="mt-4 space-y-1.5 font-display text-[clamp(1.75rem,2.35vw,2.3rem)] font-extrabold leading-[1.02]">{s.items.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-ink/15 pt-6 text-lg"><span className="font-extrabold text-velvet">Tools</span><span className="font-semibold">{tools.list.join(', ')}</span><Tape>{tools.todo}</Tape></Reveal>
      </div>
    </section>
  )
}
