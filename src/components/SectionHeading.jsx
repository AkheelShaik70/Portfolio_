import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ title, sub }) {
  const reduce = useReducedMotion()
  return (
    <div className="mb-12 max-w-2xl">
      <div className="overflow-hidden">
        <motion.h2
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
          initial={reduce ? false : { y: '100%' }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        aria-hidden="true"
        className="mt-4 h-[3px] w-24 origin-left rounded-full bg-gradient-to-r from-cyan via-teal to-violet shadow-glow"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      />
      {sub && <p className="mt-5 text-lg leading-relaxed text-slate-400">{sub}</p>}
    </div>
  )
}
