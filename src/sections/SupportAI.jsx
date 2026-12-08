import { Check, ExternalLink, Github } from 'lucide-react'
import { supportAI } from '../data/projects'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Tilt from '../components/Tilt'
import TechBadge from '../components/TechBadge'
import ArchitectureExplorer from '../components/ArchitectureExplorer'
import AIStatusPanel from '../components/AIStatusPanel'

export default function SupportAI() {
  const p = supportAI
  return (
    <section id="supportai" className="py-24">
      <div className="container-x">
        <SectionHeading title={`${p.title}: ${p.subtitle}`} sub="My featured project." />
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <Tilt className="glass h-full p-8">
              <p className="text-xl leading-relaxed text-white">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.roles.map((r) => <span key={r} className="rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-sm font-semibold text-teal">{r}</span>)}
              </div>
              <h3 className="mt-8 font-display text-sm font-semibold text-slate-200">Technologies</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t, i) => <li key={t}><TechBadge label={t} index={i} /></li>)}
              </ul>
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
                <Github size={16} aria-hidden="true" /> View on GitHub <ExternalLink size={14} aria-hidden="true" />
              </a>
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass h-full p-8">
              <h3 className="font-display text-lg font-semibold text-white">What it includes</h3>
              <ul className="mt-5 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" /> <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal><h3 className="mb-2 font-display text-2xl font-bold text-white">Interactive architecture explorer</h3>
            <p className="mb-6 max-w-2xl text-slate-400">Follow a request through the layers of SupportAI, and see where Spring Security and JWT wrap around them.</p></Reveal>
          <Reveal><ArchitectureExplorer /></Reveal>
          <Reveal><AIStatusPanel /></Reveal>
        </div>
      </div>
    </section>
  )
}
