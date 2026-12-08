import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { layers, security } from '../data/architecture'

function Node({ n, active, onSelect }) {
  const on = active === n.id
  return (
    <button
      type="button"
      onClick={() => onSelect(n.id)}
      aria-pressed={on}
      className={`w-full rounded-xl border px-4 py-3 text-left font-display text-sm font-semibold transition duration-300 ${
        on ? 'border-cyan bg-cyan/10 text-white shadow-glow' : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan/50 hover:text-white'
      }`}
    >
      {n.label}
    </button>
  )
}

export default function ArchitectureExplorer() {
  const [active, setActive] = useState('controller')
  const node = [...layers, security].find((n) => n.id === active)
  const byId = (id) => layers.find((l) => l.id === id)

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      <div className="glass p-6">
        <Node n={byId('frontend')} active={active} onSelect={setActive} />
        <div className="flow-line" aria-hidden="true" />
        <div className="rounded-2xl border border-dashed border-violet/60 bg-violet/[0.06] p-3 shadow-glow-violet">
          <button
            type="button"
            onClick={() => setActive('security')}
            aria-pressed={active === 'security'}
            className={`mb-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
              active === 'security' ? 'bg-violet/25 text-white' : 'text-violet hover:bg-violet/15'
            }`}
          >
            <ShieldCheck size={16} aria-hidden="true" /> Spring Security + JWT
            <span className="ml-auto text-xs font-medium text-slate-400">cross-cutting</span>
          </button>
          {['rest', 'controller', 'service', 'repository'].map((id, i, a) => (
            <div key={id}>
              <Node n={byId(id)} active={active} onSelect={setActive} />
              {i < a.length - 1 && <div className="flow-line" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <div className="flow-line" aria-hidden="true" />
        <Node n={byId('database')} active={active} onSelect={setActive} />
        <p className="mt-4 text-xs text-slate-500">Select a layer to explore it. A simplified view of a typical layered Spring Boot request flow.</p>
      </div>

      <div className="glass p-7" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={node.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <h4 className="font-display text-2xl font-bold text-white">{node.label}</h4>
            <dl className="mt-5 space-y-4">
              <div><dt className="text-sm font-semibold text-cyan">Responsibility</dt><dd className="mt-1">{node.responsibility}</dd></div>
              <div><dt className="text-sm font-semibold text-cyan">Example operation</dt><dd className="mt-1">{node.example}</dd></div>
              <div><dt className="text-sm font-semibold text-cyan">How it communicates</dt><dd className="mt-1">{node.talksTo}</dd></div>
              <div>
                <dt className="text-sm font-semibold text-cyan">Technologies</dt>
                <dd className="mt-2 flex flex-wrap gap-2">{node.tech.map((t) => <span key={t} className="chip">{t}</span>)}</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
