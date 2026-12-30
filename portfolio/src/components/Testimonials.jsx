import { testimonials } from '../content.js'
import Reveal from './Reveal.jsx'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section id="testimonials" data-tone="light" className="relative bg-paper pb-24 text-ink sm:pb-36">
      <div className="wrap">
        <Reveal><h2 className="h-lg">People I have worked with</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">{testimonials.map((t) => <Reveal key={t.name}><figure className="flex h-full flex-col justify-between gap-8 rounded-lg bg-white p-8"><blockquote className="text-xl font-medium leading-snug">{t.quote}</blockquote><figcaption><span className="block font-extrabold">{t.name}</span>{t.role}</figcaption></figure></Reveal>)}</div>
      </div>
    </section>
  )
}
