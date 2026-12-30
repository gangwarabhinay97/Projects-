import { MotionConfig } from 'framer-motion'
import { ShowProvider } from './lib/show.jsx'
import StageCanvas from './stage/StageCanvas.jsx'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import NextCue from './components/NextCue.jsx'
import Hero from './components/Hero.jsx'
import Hosting from './components/Hosting.jsx'
import Events from './components/Events.jsx'
import Experience from './components/Experience.jsx'
import Floor from './components/Floor.jsx'
import Leadership from './components/Leadership.jsx'
import Creative from './components/Creative.jsx'
import Social from './components/Social.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ShowProvider>
        <a href="#events" className="btn btn-red fixed left-4 top-4 z-[90] -translate-y-24 focus:translate-y-0">Skip to events</a>
        <StageCanvas />
        <Header />
        <main className="relative z-10">
          <Hero />
          <Hosting />
          <Events />
          <Experience />
          <Floor />
          <Leadership />
          <Creative />
          <Social />
          <About />
          <Skills />
          <Testimonials />
          <Contact />
        </main>
        <NextCue />
        <Intro />
      </ShowProvider>
    </MotionConfig>
  )
}
