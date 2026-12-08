import { Code2, Database, LayoutDashboard, Server, ShieldCheck, Wrench } from 'lucide-react'
import { skills, stackFlow } from '../data/skills'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import TechBadge from '../components/TechBadge'
import Tilt from '../components/Tilt'

const Icons = { Code2, Database, LayoutDashboard, Server, ShieldCheck, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container-x">
        <SectionHeading title="Technical skills" sub="The tools I use to build, secure and ship full-stack Java applications." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = Icons[s.icon]
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.07}>
                <Tilt className="glass h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon size={20} aria-hidden="true" /></span>
                    <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((t, j) => <li key={t}><TechBadge label={t} index={j} /></li>)}
                  </ul>
                </Tilt>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-10">
          <p className="mb-4 text-sm text-slate-400">How the main pieces connect in my projects</p>
          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap" role="list">
            {stackFlow.map((t, i) => (
              <div key={t} role="listitem" className="flex items-center gap-2 sm:flex-1 sm:last:flex-none">
                <span className="chip whitespace-nowrap">{t}</span>
                {i < stackFlow.length - 1 && <span aria-hidden="true" className="link-flow hidden sm:block" />}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
