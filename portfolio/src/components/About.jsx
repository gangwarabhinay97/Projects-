import { about, person } from '../content.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about" data-stage data-cue="About" className="relative">
      <div className="flex min-h-[125svh] flex-col justify-end bg-gradient-to-t from-house from-3% via-house/40 via-22% to-transparent to-45%">
        <div className="wrap pb-20"><Reveal><h2 className="h-xl max-w-[11ch]">{about.title}</h2></Reveal></div>
      </div>
      <div className="bg-house/80 pb-28 pt-6 backdrop-blur-md sm:pb-40">
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal><img src={person.photoAbout} width="1200" height="1800" alt="Abhinay Gangwar, seated in a dark suit and white shirt" loading="lazy" className="aspect-[4/5] w-full max-w-[560px] rounded-md object-cover object-[50%_82%]" /></Reveal>
          <div className="self-center">
            <Reveal><p className="font-display text-[clamp(2rem,3.5vw,3.4rem)] font-black leading-[.98] text-balance">{person.positioning}</p></Reveal>
            <div className="mt-8 max-w-[62ch] space-y-5 text-[1.08rem] text-white/88">{about.paras.map((p) => <Reveal as="p" key={p.slice(0, 20)}>{p}</Reveal>)}</div>
            <Reveal as="dl" className="mt-10">{about.facts.map(([k, v]) => <div key={k} className="grid gap-x-6 border-t-2 border-white/15 py-3.5 sm:grid-cols-[8rem_1fr]"><dt className="font-bold text-white/65">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</Reveal>
            <a href={person.resume} download className="btn btn-line mt-8">Download resume</a>
          </div>
        </div>
      </div>
    </section>
  )
}
