import { useEffect, useRef } from 'react'

export default function ParticleField() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, ps = [], raf
    const mouse = { x: -999, y: -999 }

    const init = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight
      c.width = w * dpr; c.height = h * dpr
      c.style.width = w + 'px'; c.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(85, Math.floor((w * h) / 22000))
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.4, teal: Math.random() < 0.3,
      }))
    }

    const frame = (move = true) => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        if (move) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < 130) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8 }
          p.x += p.vx; p.y += p.vy
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
          if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.teal ? 'rgba(0,213,192,.7)' : 'rgba(0,229,255,.65)'
        ctx.fill()
        for (let j = i + 1; j < ps.length; j++) {
          const q = ps[j]
          const d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < 120) {
            ctx.strokeStyle = `rgba(0,229,255,${0.12 * (1 - d / 120)})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          }
        }
      }
    }

    const loop = () => { frame(); raf = requestAnimationFrame(loop) }
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) loop()
    }

    init()
    if (reduce) frame(false); else loop()
    addEventListener('resize', init)
    addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', init)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
}
