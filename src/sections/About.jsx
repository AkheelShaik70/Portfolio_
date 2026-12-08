import { Cpu, GraduationCap, Layers, Server, ShieldCheck, Users } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Tilt from '../components/Tilt'

const Icons = { Cpu, GraduationCap, Layers, Server, ShieldCheck, Users }

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container-x">
        <SectionHeading title="About me" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="text-xl leading-relaxed text-white">{profile.aboutIntro}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-400">{profile.aboutBody}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-400">{profile.aboutCollab}</p>
            <div className="glass mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 px-6 py-4 font-display text-lg font-semibold text-white">
              {profile.philosophy.map((w, i) => (
                <span key={w} className="flex items-center gap-3">
                  <span className={i === 0 ? 'text-cyan' : i === 1 ? 'text-teal' : 'text-violet'}>{w}</span>
                  {i < 2 && <span aria-hidden="true" className="text-slate-500">→</span>}
                </span>
              ))}
              <span className="text-slate-500">.</span>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.highlights.map((h, i) => {
              const Icon = Icons[h.icon]
              return (
                <Reveal key={h.title} delay={i * 0.06}>
                  <Tilt className="glass h-full p-5">
                    <Icon size={22} className="text-cyan" aria-hidden="true" />
                    <h3 className="mt-3 font-display font-semibold text-white">{h.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{h.text}</p>
                  </Tilt>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
