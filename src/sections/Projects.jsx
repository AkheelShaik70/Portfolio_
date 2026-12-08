import { ExternalLink, Github } from 'lucide-react'
import { otherProjects } from '../data/projects'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Tilt from '../components/Tilt'
import TechBadge from '../components/TechBadge'

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container-x">
        <SectionHeading title="More projects" sub="Other applications I have built while learning." />
        <div className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Tilt className="glass flex h-full flex-col p-7" max={9}>
                <h3 className="font-display text-2xl font-bold text-white">{p.title}</h3>
                <p className="mt-3 text-slate-300">{p.description}</p>
                <ul className="mt-5 space-y-2 text-slate-400">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{h}</li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t, j) => <li key={t}><TechBadge label={t} index={j} /></li>)}
                </ul>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8 self-start">
                  <Github size={16} aria-hidden="true" /> View repository <ExternalLink size={14} aria-hidden="true" />
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
