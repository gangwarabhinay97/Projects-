import { motion } from 'framer-motion'
import { person } from '../content.js'
import { useShow } from '../lib/show.jsx'

export default function Hero() {
  const { phase, scrollTo, webgl } = useShow()
  const on = phase === 'open'
  return (
    <section id="top" data-stage className="relative h-[185svh]">
      <div className="sticky top-0 flex h-svh flex-col justify-end overflow-hidden">
        {!webgl && <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_50%_30%,#c4122a,#3a0611_60%,#0b090b)]" />}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[50%] bg-gradient-to-t from-house via-house/70 to-transparent" />
        <motion.div className="wrap pb-24 max-sm:pb-7 sm:pb-12" initial={false} animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
          <h1 className={webgl ? 'sr-only' : 'h-xl mb-6'}>{person.name}, event manager, anchor, social media manager and video editor</h1>
          <div className="grid items-end gap-x-14 gap-y-5 lg:grid-cols-[1.15fr_1fr] lg:pr-60">
            <p className="font-display text-[clamp(2.15rem,4.7vw,4.6rem)] font-black leading-[0.92] text-balance">{person.headline}</p>
            <div>
              <p className="max-w-[52ch] text-white/88">{person.intro}</p>
              <div className="mt-5 flex flex-wrap gap-2.5 max-sm:[&_.btn]:px-4 max-sm:pr-16">
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }} className="btn btn-red">Let's work together</a>
                <a href="#events" onClick={(e) => { e.preventDefault(); scrollTo('#events') }} className="btn btn-line">Explore my work</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
