import { Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
import Navbar from '../components/Navbar'
import ParticleField from '../components/ParticleField'
import MouseLight from '../components/MouseLight'

export default function SiteLayout({ children }) {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:font-semibold focus:text-midnight">
        Skip to content
      </a>
      <div className="atmosphere" aria-hidden="true" />
      <div className="grid-glow" aria-hidden="true" />
      <ParticleField />
      <MouseLight />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <footer className="relative z-10 border-t border-white/10 py-10">
        <div className="container-x flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React, Vite, Tailwind CSS and Framer Motion.</p>
          <div className="flex gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cyan"><Linkedin size={18} /></a>
          </div>
        </div>
      </footer>
    </>
  )
}
