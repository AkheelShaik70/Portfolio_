import { useEffect, useRef } from 'react'

export default function MouseLight() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    let raf
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(0,229,255,.09), rgba(139,92,246,.05) 40%, transparent 70%)`
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]" />
}
