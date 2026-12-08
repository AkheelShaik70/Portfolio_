import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SiteLayout from './layouts/SiteLayout'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import SupportAI from './sections/SupportAI'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Journey from './sections/Journey'
import Contact from './sections/Contact'

function Intro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1300)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[200] grid place-items-center bg-midnight"
      initial={{ clipPath: 'inset(0 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="text-center">
        <p className="font-display text-5xl font-extrabold text-white">
          <span className="text-cyan">A</span>S
        </p>
        <motion.div className="mx-auto mt-4 h-[2px] origin-left bg-gradient-to-r from-cyan to-teal" initial={{ width: 0 }} animate={{ width: 120 }} transition={{ duration: 1, ease: 'easeInOut' }} />
      </div>
    </motion.div>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  const [intro, setIntro] = useState(() => {
    try { return !reduce && !sessionStorage.getItem('intro-seen') } catch { return !reduce }
  })
  const done = () => {
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* storage unavailable */ }
    setIntro(false)
  }
  return (
    <>
      <AnimatePresence>{intro && <Intro onDone={done} />}</AnimatePresence>
      <SiteLayout>
        <Hero />
        <About />
        <Skills />
        <SupportAI />
        <Projects />
        <Education />
        <Journey />
        <Contact />
      </SiteLayout>
    </>
  )
}
