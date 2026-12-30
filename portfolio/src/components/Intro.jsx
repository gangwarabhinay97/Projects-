import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useShow } from '../lib/show.jsx'
import { calls } from '../stage/StageCanvas.jsx'

export default function Intro() {
  const { phase, go, open, muted, toggleSound, introStart } = useShow()
  const [call, setCall] = useState(-1)
  useEffect(() => {
    if (phase !== 'running') { setCall(-1); return }
    const ids = calls.map(([t], i) => setTimeout(() => setCall(i), Math.max(0, t * 1000 - (performance.now() - introStart.current))))
    return () => ids.forEach(clearTimeout)
  }, [phase, introStart])
  const last = call === calls.length - 1
  return (
    <AnimatePresence>
      {phase !== 'open' && (
        <motion.div className="fixed inset-0 z-[80] flex flex-col justify-between p-5 sm:p-8" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex justify-end gap-2">
            <button onClick={toggleSound} aria-pressed={!muted} className="btn btn-line !min-h-11 !px-3.5" aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
            <button onClick={open} className="btn btn-line !min-h-11 !px-4">Skip intro</button>
          </div>
          {phase === 'waiting' ? (
            <motion.div className="flex flex-col items-center gap-7 pb-4 text-center sm:pb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }}>
              <div>
                <h2 className="h-md">The house is empty.</h2>
                <p className="mt-2 text-lg text-white/80">You are calling the show. Press the button.</p>
              </div>
              <button onClick={go} autoFocus className="go h-28 w-28 text-5xl" aria-label="Go. Start the show">GO</button>
            </motion.div>
          ) : (
            <div className="flex min-h-24 items-end justify-center pb-6 text-center" aria-live="polite">
              <AnimatePresence mode="wait">
                {call >= 0 && !last && (
                  <motion.p key={call} className="flex items-center gap-4 font-display text-[clamp(1.8rem,4vw,3rem)] font-extrabold leading-none" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                    <span className={`h-4 w-4 shrink-0 rounded-full ${call === calls.length - 2 ? 'bg-cue' : 'bg-go'}`} />{calls[call][1]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
