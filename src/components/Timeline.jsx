import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Timeline({ items }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <ol ref={ref} className="relative pl-8 md:pl-10">
      <span aria-hidden="true" className="absolute left-[11px] top-0 bottom-0 w-px bg-white/10" />
      <motion.span aria-hidden="true" style={{ height: h }} className="absolute left-[11px] top-0 w-px bg-gradient-to-b from-cyan to-teal shadow-[0_0_12px_#00E5FF]" />
      {items.map((it) => (
        <li key={it.title} className="group relative pb-9 last:pb-0">
          <span aria-hidden="true" className="absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full border border-cyan/50 bg-midnight transition group-hover:border-cyan group-hover:shadow-glow md:-left-10">
            <span className="h-2 w-2 rounded-full bg-cyan" />
          </span>
          {it.period && <p className="text-sm font-semibold text-teal">{it.period}</p>}
          <h3 className="mt-1 font-display text-lg font-semibold text-white">{it.title}</h3>
          {it.place && <p className="text-slate-400">{it.place}</p>}
          {it.score && <p className="mt-1 text-sm font-medium text-cyan">{it.score}</p>}
          {it.note && <p className="mt-1 max-w-lg text-slate-400">{it.note}</p>}
        </li>
      ))}
    </ol>
  )
}
