import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { accounts, socialWork } from '../content.js'
import { sound } from '../lib/sound.js'
import Reveal from './Reveal.jsx'

const themes = [['#161216', '#e8283c', '#ffffff'], ['#d9530f', '#7a1c06', '#ffb347'], ['#123b33', '#1f7a5a', '#f2e9c9'], ['#12307a', '#c81f33', '#eef1fb']]
export default function Social() {
  const [on, setOn] = useState(0), a = accounts[on], t = themes[on % themes.length]
  return (
    <section id="social" data-tone="light" data-cue="Social media" className="relative overflow-hidden bg-paper py-24 text-ink sm:py-36">
      <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <Reveal><h2 className="h-xl max-w-[10ch]">Four college pages. One voice each.</h2><p className="mt-6 max-w-[52ch] text-lg">I plan the content, direct the creative, write the captions and keep the calendar moving, so each page sounds like itself and every event gets its audience.</p></Reveal>
          <div className="mt-12" role="tablist" aria-label="Accounts" aria-orientation="vertical">
            {accounts.map((x, i) => (
              <button key={x.name} role="tab" aria-selected={on === i} aria-controls="feed" onClick={() => { setOn(i); sound('tick') }} className="block w-full border-t-2 border-ink/15 py-5 text-left last:border-b-2">
                <span className={`font-display text-[clamp(2.3rem,4.4vw,4rem)] font-black leading-none transition-colors ${on === i ? 'text-cue' : 'hover:text-velvet'}`}>{x.name}</span>
                <span className="block font-semibold">{x.what}</span>
                <span className={`grid transition-[grid-template-rows] duration-400 ${on === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><span className="overflow-hidden"><span className="block max-w-[50ch] pt-2">{x.text}</span></span></span>
              </button>
            ))}
          </div>
        </div>
        <Reveal className="self-center justify-self-center">
          <div id="feed" role="tabpanel" className="w-[min(86vw,390px)] rounded-[46px] bg-ink p-3 shadow-[0_40px_80px_-20px_rgb(22_18_22/.5)]">
            <div className="overflow-hidden rounded-[35px] bg-white pb-7">
              <div className="flex items-center gap-4 px-5 pb-5 pt-9">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-3xl font-black text-white transition-colors duration-500" style={{ background: t[1] }}>{a.name[0]}</span>
                <span className="leading-tight"><span className="block text-lg font-extrabold">{a.name}</span><span className="text-[15px] text-ink/75">{a.what}</span></span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={on} className="grid grid-cols-3 gap-[3px]" initial="off" animate="on" exit={{ opacity: 0, transition: { duration: 0.12 } }} variants={{ on: { transition: { staggerChildren: 0.03 } } }}>
                  {(a.shots.length ? a.shots.slice(0, 9) : socialWork).map((s, i) => (
                    <motion.div key={s} variants={{ off: { opacity: 0, scale: 0.8 }, on: { opacity: 1, scale: 1 } }} className="aspect-[4/5]">
                      {a.shots.length ? <img src={s} alt={`Post from ${a.name}`} loading="lazy" className="h-full w-full object-cover" /> : <div className="flex h-full items-end p-2.5 font-display text-[1.32rem] font-black leading-[.94]" style={{ background: t[[0, 1, 2, 2, 0, 1, 1, 2, 0][i]], color: [2, 3, 7].includes(i) ? '#161216' : '#fff' }}>{s}</div>}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
              {a.url && <a href={a.url} target="_blank" rel="noreferrer" className="btn btn-ink mx-5 mt-5 !flex">Open the page <ArrowUpRight size={19} /></a>}
            </div>
          </div>
          
        </Reveal>
      </div>
    </section>
  )
}
