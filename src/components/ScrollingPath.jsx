import React from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

// One straight line down the middle of the page, from the top of Services to the top of Contact. The faint track is
// always there; the fill and the glowing orb follow the centre of the viewport.
//
// It sits at z-5: above section backgrounds, below section content (z-10), so
// cards with the opaque `.surface` fill pass over it cleanly. Positions are
// measured only on resize/layout changes; scrolling drives transforms only.
export default function ScrollingPath({ startSelector = '#services', endSelector = '#contact' }){
  const [box, setBox] = React.useState(null) // { top, height }
  const [vh, setVh] = React.useState(typeof window !== 'undefined' ? window.innerHeight : 800)

  React.useEffect(() => {
    const measure = () => {
      const start = document.querySelector(startSelector)
      const end = document.querySelector(endSelector)
      if (!start || !end) return
      const top = start.getBoundingClientRect().top + window.scrollY
      const bottom = end.getBoundingClientRect().top + window.scrollY
      setBox(prev => (prev && prev.top === top && prev.height === bottom - top) ? prev : { top, height: Math.max(0, bottom - top) })
      setVh(window.innerHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [startSelector, endSelector])

  const { scrollY } = useScroll()
  const raw = useTransform(scrollY, y => {
    if (!box || !box.height) return 0
    return Math.min(1, Math.max(0, (y + vh * 0.5 - box.top) / box.height))
  })
  const progress = useSpring(raw, { stiffness: 160, damping: 32, mass: 0.4 })
  const orbY = useTransform(progress, p => (box ? p * box.height : 0))

  if (!box) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 z-[5] hidden w-[3px] -translate-x-1/2 md:block"
      style={{ top: box.top, height: box.height }}
    >
      <div className="absolute inset-0 rounded-full bg-text-brown/10 dark:bg-text-cream/10" />
      <motion.div
        style={{ scaleY: progress }}
        className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-brown-900 via-text-brown to-brown-900 dark:from-brown-400 dark:via-brown-200 dark:to-brown-400"
      />
      <motion.div style={{ y: orbY }} className="absolute left-1/2 top-0 -ml-1.5 -mt-1.5">
        <span className="block h-3 w-3 rounded-full bg-brown-900 dark:bg-brown-100 shadow-[0_0_12px_4px_rgba(93,58,30,0.35)] dark:shadow-[0_0_14px_5px_rgba(200,152,84,0.55)]" />
      </motion.div>
    </div>
  )
}
