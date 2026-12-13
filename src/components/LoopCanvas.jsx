import React from 'react'

// Hairline background: large closed, irregular loops drawn on one canvas.
// Each loop is a smooth closed curve through a ring of points whose radii
// breathe on their own sine waves while the loop slowly drifts, so the
// shapes keep reshaping and never repeat in step. Positions are fractions
// of the viewport; several loops sit partly off-screen on purpose.
const LOOPS = [
  { x: 0.20, y: 0.30, r: 0.17, pts: 7, seed: 1.3 },
  { x: 0.55, y: -0.02, r: 0.24, pts: 8, seed: 2.9 },
  { x: 1.02, y: 0.22, r: 0.20, pts: 7, seed: 4.1 },
  { x: 0.74, y: 0.78, r: 0.14, pts: 6, seed: 5.7 },
  { x: 0.08, y: 0.92, r: 0.16, pts: 7, seed: 7.2 },
  { x: 0.42, y: 0.62, r: 0.07, pts: 6, seed: 8.8 },
]

function loopPoints(L, t, W, H){
  const base = L.r * Math.min(W, H) * 1.6
  const cx = (L.x + 0.03 * Math.sin(t * 0.07 + L.seed)) * W
  const cy = (L.y + 0.04 * Math.cos(t * 0.06 + L.seed * 1.7)) * H
  const rot = t * 0.02 + L.seed
  const out = []
  for (let k = 0; k < L.pts; k++) {
    const a = rot + (k / L.pts) * Math.PI * 2
    const wob = 1 + 0.22 * Math.sin(t * (0.21 + k * 0.03) + L.seed * (k + 1)) + 0.1 * Math.sin(t * 0.13 + k * 2.1)
    // squash so loops read as organic ovals rather than circles
    out.push([cx + Math.cos(a) * base * wob * 1.15, cy + Math.sin(a) * base * wob * 0.82])
  }
  return out
}

// Closed Catmull-Rom spline through the points, drawn as cubic béziers.
function strokeClosed(ctx, p){
  const n = p.length
  ctx.beginPath()
  ctx.moveTo(p[0][0], p[0][1])
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n]
    ctx.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6,
      p2[0], p2[1],
    )
  }
  ctx.closePath()
  ctx.stroke()
}

export default function LoopCanvas({ className = '', hideOver = null }){
  const ref = React.useRef(null)
  const [hidden, setHidden] = React.useState(false)

  // Fade out while a given section (e.g. #projects) fills the middle of the screen.
  React.useEffect(() => {
    if (!hideOver) return
    let raf = 0
    const check = () => {
      raf = 0
      const el = document.querySelector(hideOver)
      if (!el) return setHidden(false)
      const r = el.getBoundingClientRect(), mid = window.innerHeight / 2
      setHidden(r.top < mid && r.bottom > mid)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf) }
  }, [hideOver])

  React.useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, raf = 0, last = 0
    const t0 = performance.now() - 40000 // start mid-motion, not from the seed pose

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth; H = canvas.clientHeight
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (now) => {
      const dark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, W, H)
      ctx.lineWidth = 1
      ctx.strokeStyle = dark ? 'rgba(232, 214, 186, 0.16)' : 'rgba(70, 48, 30, 0.22)'
      const t = (now - t0) / 1000
      for (const L of LOOPS) strokeClosed(ctx, loopPoints(L, t, W, H))
    }
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      if (document.hidden || now - last < 33) return // ~30fps is plenty for slow drift
      last = now
      draw(now)
    }
    size()
    draw(performance.now())
    if (!still) raf = requestAnimationFrame(tick)
    const onResize = () => { size(); draw(performance.now()) }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none h-full w-full transition-opacity duration-700 ${hidden ? 'opacity-0' : 'opacity-100'} ${className}`}
    />
  )
}
