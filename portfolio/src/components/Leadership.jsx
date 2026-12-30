import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { channels, person } from '../content.js'
import { sound } from '../lib/sound.js'
import Reveal from './Reveal.jsx'

export default function Leadership() {
  const [on, setOn] = useState(0)
  return (
    <section id="leadership" data-cue="Leadership" className="relative bg-velvet">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        {person.photoLead && <div className="relative min-h-[70svh] lg:min-h-[108svh]"><img src={person.photoLead} alt="Abhinay Gangwar in a dark suit, looking to one side" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" /></div>}
        <div className="flex flex-col justify-center px-5 py-20 sm:px-[5vw] lg:py-28">
          <Reveal><h2 className="h-xl max-w-[10ch]">One plan, six channels.</h2><p className="mt-6 max-w-[56ch] text-lg">An event is mostly people who need different things at the same moment. This is who I talk to, and how. Press a channel.</p></Reveal>
          <Reveal className="mt-10 rounded-xl bg-[#1b181c] p-4 shadow-[0_24px_60px_rgb(40_0_8/.45)] sm:p-6">
            <div role="tablist" aria-label="Channels" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {channels.map((c, i) => (
                <button key={c.ch} role="tab" id={`ch-${i}`} aria-selected={on === i} aria-controls="ch-panel" onClick={() => { setOn(i); sound('tick') }} className={`flex min-h-14 items-center gap-3 rounded-md px-4 text-left text-[17px] font-bold transition-colors ${on === i ? 'bg-[#4a4249]' : 'bg-[#2c272d] hover:bg-[#383239]'}`}>
                  <span className={`h-3 w-3 shrink-0 rounded-full transition-all ${on === i ? 'bg-go shadow-[0_0_14px_#2fd67b]' : 'bg-[#6d3038]'}`} />{c.ch}
                </button>
              ))}
            </div>
            <div id="ch-panel" role="tabpanel" aria-labelledby={`ch-${on}`} className="mt-4 min-h-44 rounded-md bg-[#0f0d10] p-5 sm:min-h-32 sm:p-7">
              <AnimatePresence mode="wait"><motion.p key={on} className="text-[clamp(1.15rem,1.7vw,1.5rem)] font-medium leading-snug" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.2 }}>{channels[on].text}</motion.p></AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
