import { useState } from 'react'
import { Download, Mail } from 'lucide-react'
import { hire, person } from '../content.js'
import { useShow } from '../lib/show.jsx'
import { sound } from '../lib/sound.js'
import Reveal from './Reveal.jsx'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY
export default function Contact() {
  const { replay, scrollTo } = useShow()
  const [want, setWant] = useState(hire[0].id), [state, setState] = useState('idle'), [errs, setErrs] = useState({})
  const pick = hire.find((h) => h.id === want)
  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target)), bad = {}
    if (!f.name.trim()) bad.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) bad.email = 'Please add an email I can reply to.'
    if (f.message.trim().length < 5) bad.message = 'Tell me a little about it.'
    setErrs(bad); const first = Object.keys(bad)[0]; if (first) return document.getElementById('f-' + first).focus()
    const subject = `${pick.label} enquiry from ${f.name}`
    if (!KEY) {
      const body = `${f.message}\n\nLooking for: ${pick.label}\nDate: ${f.date || 'not fixed yet'}\n\n${f.name}\n${f.email}`
      location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setState('mail')
    }
    setState('sending')
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: KEY, subject, from_name: 'Portfolio website', name: f.name, email: f.email, service: pick.label, event_date: f.date, message: f.message, botcheck: f.botcheck }) })
      if (!(await r.json()).success) throw 0
      setState('sent'); e.target.reset(); sound('press')
    } catch { setState('error') }
  }
  const Field = ({ id, label, ...p }) => <label className="block font-bold" htmlFor={`f-${id}`}>{label}<input id={`f-${id}`} name={id} className="field mt-1.5 font-normal" aria-invalid={!!errs[id]} aria-describedby={errs[id] ? `e-${id}` : undefined} {...p} />{errs[id] && <span id={`e-${id}`} className="mt-1 block text-[15px] text-velvet">{errs[id]}</span>}</label>
  return (
    <section id="contact" data-stage data-cue="Contact" className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-house via-transparent via-40% to-house" />
      <div className="wrap grid gap-x-16 gap-y-12 pb-20 pt-28 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-36">
        <Reveal className="flex flex-col justify-between gap-10">
          <div><h2 className="h-lg max-w-[13ch]">Have an event to execute or a project to create? Let's make it happen.</h2><p className="mt-6 max-w-[42ch] text-lg text-white/88">The stage is empty again. It is ready for yours.</p></div>
          <div className="space-y-4">
            <a href={`mailto:${person.email}`} className="link inline-block break-all text-[clamp(1.2rem,2vw,1.6rem)] font-bold">{person.email}</a>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-line" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              {person.instagram && <a className="btn btn-line" href={person.instagram} target="_blank" rel="noreferrer">Instagram</a>}
              {person.whatsapp && <a className="btn btn-line" href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>}
              <a className="btn btn-line" href={person.resume} download><Download size={19} />Resume</a>
            </div>
            
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="rounded-xl bg-paper p-5 text-ink sm:p-8">
            <fieldset><legend className="font-display text-[2.2rem] font-black leading-none">Hire me for</legend>
              <div className="mt-4 flex flex-wrap gap-2">{hire.map((h) => <label key={h.id} className="cursor-pointer"><input type="radio" name="service" value={h.id} checked={want === h.id} onChange={() => { setWant(h.id); sound('tick') }} className="peer sr-only" /><span className="flex min-h-12 items-center rounded-md bg-white px-4 font-bold transition-colors peer-checked:bg-cue peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-ink hover:bg-[#e2dfde]">{h.label}</span></label>)}</div>
              <p className="mt-3 min-h-7 font-medium">{pick.line}</p></fieldset>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">{Field({ id: 'name', label: 'Your name', autoComplete: 'name' })}{Field({ id: 'email', label: 'Email', type: 'email', autoComplete: 'email' })}</div>
            <div className="mt-4">{Field({ id: 'date', label: 'Event date, if you have one', type: 'date' })}</div>
            <label className="mt-4 block font-bold" htmlFor="f-message">What are you planning?<textarea id="f-message" name="message" rows="4" className="field mt-1.5 font-normal" aria-invalid={!!errs.message} aria-describedby={errs.message ? 'e-message' : undefined} />{errs.message && <span id="e-message" className="mt-1 block text-[15px] text-velvet">{errs.message}</span>}</label>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <button className="btn btn-red mt-5 w-full hover:!bg-ink hover:!text-white" disabled={state === 'sending'}><Mail size={20} />{state === 'sending' ? 'Sending' : 'Send message'}</button>
            <p role="status" className="mt-3 min-h-6 font-semibold">{state === 'sent' && 'Message sent. I will reply by email.'}{state === 'mail' && 'Your email app should be open with the message ready to send.'}{state === 'error' && <>That did not go through. Please email me at {person.email}.</>}</p>
          </form>
        </Reveal>
      </div>
      <footer className="wrap flex flex-wrap items-center justify-between gap-4 pb-24 pt-6 sm:pb-8 sm:pr-60">
        <p>{person.name}, {person.location}</p>
        <div className="flex gap-6 font-semibold"><button className="link" onClick={() => scrollTo('#top')}>Back to the top</button><button className="link" onClick={replay}>Run the show again</button></div>
      </footer>
    </section>
  )
}
