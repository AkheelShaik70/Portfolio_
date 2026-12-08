import { Component, lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ChevronDown, Coffee, Atom, Database, Download, FolderOpen, GitBranch, Github, KeyRound, Leaf, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
import profileImg from '../assets/profile.jpg'

const HeroScene = lazy(() => import('../components/HeroScene.jsx'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const floaters = [
  { Icon: Coffee, label: 'Java', cls: 'left-[2%] top-[14%]' },
  { Icon: Leaf, label: 'Spring Boot', cls: 'right-[0%] top-[8%]' },
  { Icon: Atom, label: 'React', cls: 'right-[2%] top-[52%]' },
  { Icon: Database, label: 'MySQL', cls: 'left-[0%] top-[56%]' },
  { Icon: KeyRound, label: 'JWT', cls: 'left-[22%] top-[0%]' },
  { Icon: GitBranch, label: 'Git', cls: 'right-[20%] top-[76%]' },
]

export default function Hero() {
  const root = useRef(null)
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-letter', { yPercent: 115, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.045, delay: 1.2 })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section id="home" ref={root} className="relative flex min-h-screen items-center pb-24 pt-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h1 aria-label="Akheel Shaik" className="font-display text-[clamp(3rem,9vw,6.4rem)] font-extrabold leading-[.95] tracking-tight text-white">
            {['AKHEEL', 'SHAIK'].map((word) => (
              <span key={word} aria-hidden="true" className="block overflow-hidden pb-[.08em]">
                {[...word].map((ch, i) => <span key={i} className="hero-letter inline-block">{ch}</span>)}
              </span>
            ))}
          </h1>
          <p className="mt-6 font-display text-xl font-semibold text-cyan sm:text-2xl">{profile.roles[0]}</p>
          <p className="font-display text-lg text-teal sm:text-xl">{profile.roles[1]}</p>
          <p className="mt-8 max-w-xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">{profile.headline}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400">{profile.description}</p>
          <p className="mt-5 font-display text-sm font-medium text-slate-200">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={profile.resume} download="Akheel_Shaik_Resume.pdf" className="btn btn-primary"><Download size={16} aria-hidden="true" /> Download Resume</a>
            <a href="#supportai" className="btn btn-ghost"><FolderOpen size={16} aria-hidden="true" /> Explore Projects</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="btn btn-ghost !px-3.5"><Linkedin size={18} /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="btn btn-ghost !px-3.5"><Github size={18} /></a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="absolute inset-0">
            <SceneBoundary>
              <Suspense fallback={null}>
                <HeroScene reduce={!!reduce} />
              </Suspense>
            </SceneBoundary>
          </div>

          <div className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2">
            <div aria-hidden="true" className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-cyan via-teal to-violet opacity-80 blur-[2px]" />
            <img
              src={profileImg}
              alt="Portrait of Akheel Shaik"
              width="640"
              height="640"
              className="relative h-full w-full rounded-full border-2 border-midnight object-cover"
            />
          </div>

          {floaters.map(({ Icon, label, cls }, i) => (
            <motion.div
              key={label}
              className={`glass absolute flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white ${cls}`}
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 4.5 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
            >
              <Icon size={15} className="text-cyan" aria-hidden="true" /> {label}
            </motion.div>
          ))}
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-slate-400 hover:text-cyan sm:flex">
        <span className="relative block h-9 w-5 rounded-full border border-white/30">
          <span className="scroll-dot absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-cyan" />
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
