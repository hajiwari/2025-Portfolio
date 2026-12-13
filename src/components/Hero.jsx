import React from 'react'
import { motion, AnimatePresence, LayoutGroup, useAnimationFrame } from 'framer-motion'
import { useEffect, useState, useMemo, useRef } from 'react'
import QuickAccess from './QuickAccess'

export default function Hero(){
  const [scrolled, setScrolled] = useState(false)
  const [showLines, setShowLines] = useState(false)
  const [linesAnimating, setLinesAnimating] = useState(false)
  const [waveStartKey, setWaveStartKey] = useState(0)
  const heroReadySent = useRef(false)
  const heroImgLoaded = useRef(false)
  const firstStrokeStarted = useRef(false)
  const [typedText, setTypedText] = useState('')
  const [intro, setIntro] = useState(false) // No overlay; sequence runs inline
  const [hiNearFinal, setHiNearFinal] = useState(false) // deprecated, kept for layout stability (no-op)
  const [hiBrick, setHiBrick] = useState(false) // toggle Brick Sans after 0.5s
  const [hiText, setHiText] = useState("Hey!") // standalone then "Hey! I'm"
  const [showHi, setShowHi] = useState(true)
  const [showFullName, setShowFullName] = useState(false) // "Jaime Dela Cruz III"
  const [showCallMe, setShowCallMe] = useState(false) // pill: "but you can call me"
  const [revealHajime, setRevealHajime] = useState(false) // finally reveal HAJIME
  const fullText = 'HAJIME'
  const [nameShrink, setNameShrink] = useState(false)
  
  // Check if this is a first visit or reload
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('heroAnimationSeen')
    }
    return true
  })
  
  // Track theme to switch HAJIME outline color in light vs dark
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })

  // Build meta for lines that meet at x=0; shape animated per-line (not as a group)
  const abstractLines = useMemo(() => {
    const W = 1440
    const yAnchor = 450
  const count = 1
    const baseSpacing = 12
  const ampBase = 120 // very tall peak at center
    const grads = ['url(#heroLineA)', 'url(#heroLineB)', 'url(#heroLineC)']
    const lines = []
    for (let i = 0; i < count; i++) {
      const idxFromCenter = i - Math.floor((count - 1) / 2)
      lines.push({
        idx: i,
        idxFromCenter,
        stroke: grads[i % grads.length],
        width: 1.4 + ((i % 5) * 0.12),
        opacity: 0.2 - (i % 7) * 0.007,
        amp: ampBase, // same amplitude for consistent shape across lines
        offset: idxFromCenter * baseSpacing,
        endX: W,
      })
    }
    return { lines, W, yAnchor, centerIdx: Math.floor((count - 1) / 2) }
  }, [])

  // Smoothstep helper for gradual dispersion near the anchor
  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
    return t * t * (3 - 2 * t)
  }

  // Preload hero image so reveal isn't blocked by network
  useEffect(() => {
    const img = new Image()
    img.decoding = 'async'
    img.loading = 'eager'
    img.src = '/assets/hero.jpg'
    img.onload = () => { heroImgLoaded.current = true }
  }, [])

  // Observe <html> class changes to react to theme toggle from Header
  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return
    const el = document.documentElement
    const update = () => setIsDark(el.classList.contains('dark'))
    update()
    const obs = new MutationObserver(() => update())
    obs.observe(el, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  // Per-line animated path that keeps the start pinned at (0, yAnchor)
  const LinePath = ({ meta, config }) => {
    const pathRef = useRef(null)
    const startRef = useRef(0)
  useEffect(() => { startRef.current = performance.now() }, [])
  // Reset the phase start when runId changes (e.g., blur completes)
  useEffect(() => { startRef.current = performance.now() }, [config.runId])
    useAnimationFrame((t) => {
      const elapsed = (t - startRef.current) / 1000
  const phaseTime = linesAnimating ? Math.max(0, elapsed - config.delay) : 0
      const phase = phaseTime * config.speed // same speed for all lines
  const steps = 420
      let d = `M 0 ${config.yAnchor}`
      for (let s = 1; s <= steps; s++) {
        const tt = s / steps
        const x = tt * meta.endX
        // Hold perfectly straight for the first ~20% of width, then ramp in smoothly
        const env = smoothstep(config.anchorHoldPx, config.anchorHoldPx + config.anchorRampPx, x)
        // Normalize x to the post-hold region so we get exactly two humps total (one full cycle)
        const xRel = Math.max(0, x - config.anchorHoldPx)
  const denom = Math.max(1, meta.endX - config.anchorHoldPx)
  let tWave = Math.pow(xRel / denom, config.phaseGamma)
  // slight horizontal wobble so it isn't purely vertical
  tWave = Math.max(0, Math.min(1, tWave + 0.012 * Math.sin(phase * 0.35)))
  const endBoost = 1 - Math.pow(1 - tt, config.widenEndBoostExp)
  const widenTail = 1 + (config.widenEndGain * Math.pow(tt, config.widenEndGainExp))
  // Temporal pulse so right-end gaps breathe over time (cloth-like)
  const gapPulse = 1 + (config.widenTemporalAmp * Math.sin(phase * config.widenTemporalRate)) * Math.pow(tt, config.widenTemporalExp)
  const widenEase = Math.pow(tt, config.widenExp) * endBoost * widenTail * gapPulse // strong, time-varying widening near end
  // (diag bias removed)
        // Amplitude decay so second hump is flatter than first
        const ampEnv = 1 - (config.ampDecay * Math.pow(tWave, config.ampDecayExp))
        // Traveling wave: natural up/down bumps moving across the width
  const spatial = Math.sin(Math.PI * tWave) // fixed crest at center
  const ampMod = Math.sin(phase + 0.001) // start with non-zero velocity for immediate motion
        const frontEnv = smoothstep(config.frontStart, config.frontEnd, tWave) // subtle near left, full afterward
        const ampCenter = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, tWave))), config.centerAmpExp) // tallest at center
        const ampDrift = 0.7 + 0.25 * Math.sin(phase * 0.9) + 0.15 * Math.sin(phase * 0.41 + 0.7)
        const y = config.yAnchor
          + spatial * (meta.amp * ampEnv) * frontEnv * ampCenter * ampMod * ampDrift * env
          + meta.offset * widenEase * env
        d += ` L ${x} ${y}`
      }
      if (pathRef.current) pathRef.current.setAttribute('d', d)
    })
    return (
      <path
        ref={pathRef}
        d={`M 0 ${config.yAnchor} L ${meta.endX} ${config.yAnchor}`}
        fill="none"
        stroke={meta.stroke}
        strokeOpacity={meta.opacity}
        strokeWidth={meta.width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrolled(scrollPosition > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // No global auto-start; reveal is controlled by brush start + image load

  // Reset motion flag when hidden
  useEffect(() => {
    if (!showLines) setLinesAnimating(false)
  }, [showLines])

  // The on-load workflow intro (IntroRun) plays first; the hero reveals when
  // it fires 'intro:done' (immediately on repeat visits in the session).
  useEffect(() => {
    const reveal = () => {
      setHiText("Hey! I'm")
      setHiBrick(true)
      setShowFullName(true)
      setShowCallMe(false)
      setRevealHajime(true)
    }
    if (window.__introDone) { reveal(); return }
    window.addEventListener('intro:done', reveal, { once: true })
    return () => window.removeEventListener('intro:done', reveal)
  }, [])

  // Remove typing animation: set full name once
  useEffect(() => {
    setTypedText(fullText)
  }, [])

  // When HAJIME reveals, keep name large during move, then shrink after
  useEffect(() => {
    if (revealHajime) {
      setNameShrink(false)
      // On first visit: normal delay, on return visit: shorter delay
      const delay = 100
      const t = setTimeout(() => setNameShrink(true), delay)
      return () => clearTimeout(t)
    } else {
      setNameShrink(false)
    }
  }, [revealHajime, isFirstVisit])

  // Reset motion flag if lines are ever hidden again
  useEffect(() => {
    if (!showLines) setLinesAnimating(false)
  }, [showLines])
  return (
    <section id="hero" className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden bg-white dark:bg-black" style={{ background: undefined }}>
  {/* No overlay; inline sequence */}
  {/* Background line removed as requested */}

  <LayoutGroup>
  <div className="max-w-7xl mx-auto px-6 lg:px-8 relative w-full py-6 flex flex-col items-center justify-center">
        {/* Hi! I'm - smooth font crossfade near final position (centered), hidden when HAJIME reveals */}
            <motion.div layout="position" className="w-full flex flex-col items-center">
              <motion.div 
                key="hi-line"
                layout="position"
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ duration: 0.6, delay: 0.1 }}
                className="hidden"
              >
                <span className="relative inline-block leading-none text-2xl md:text-3xl font-light text-text-brown dark:text-text-cream text-center">
                  {/* Overlay two fonts and crossfade to avoid layout jump */}
                  <motion.span
                    className="font-heading block absolute inset-0 whitespace-nowrap"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: hiBrick ? 0 : 1 }}
                    transition={{ duration: 0.25 }}
                    aria-hidden={hiBrick}
                  >
                    {hiText}
                  </motion.span>
                  <motion.span
                    className="font-brick block absolute inset-0 whitespace-nowrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hiBrick ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    aria-hidden={!hiBrick}
                  >
                    {hiText}
                  </motion.span>
                  {/* Placeholder locks the width to prevent stretch */}
                  <span className="invisible block whitespace-nowrap">{hiText}</span>
                </span>
              </motion.div>

        {/* Initial full name: appears after "I'm" and hides before the pill */}
          {showFullName && !revealHajime && (
            <motion.div
              key="full-name-initial"
              layoutId="full-name"
              layout
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="relative z-20 w-full flex justify-center mb-[2px]"
            >
              <h2 className="font-game font-bold leading-none whitespace-nowrap tracking-wide text-text-brown dark:text-text-cream text-center text-2xl md:text-3xl lg:text-4xl">
                Jaime Dela Cruz III
              </h2>
            </motion.div>
          )}
            </motion.div>
        

        {/* Temporary pill: "but you can call me" */}
  {(
          <AnimatePresence>
            {showCallMe && (
              <motion.div
                key="call-me-pill"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="mb-6 relative z-10"
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-transparent text-text-brown dark:text-text-cream font-sans text-xs md:text-sm">
                  but you can call me
                </div>
              </motion.div>
            )}
          </AnimatePresence>
  )}

  {/* HAJIME - reveal only after pill hides */}
        {revealHajime && (
          <div className="relative -mt-1 mb-2 md:mb-0 flex justify-center">
            {/* Base filled title (under hero image by DOM order and z-0) */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-[7rem] sm:text-[10rem] md:text-[min(16rem,26vh)] lg:text-[min(20rem,28vh)] xl:text-[min(24rem,28vh)] font-bold leading-none relative z-0 text-accent invisible"
              style={{ 
                letterSpacing: '0.08em',
                fontFamily: 'Bebas Neue, Anton, Impact, "Arial Black", sans-serif',
                fontWeight: 700,
                color: '#dac8ab'
              }}
            >
              {typedText}
            </motion.h1>

            {/* Filled SVG duplicate (beneath hero image) for perfect alignment with outline */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            >
              <div
                className="font-bold leading-none text-center text-[7rem] sm:text-[10rem] md:text-[min(16rem,26vh)] lg:text-[min(20rem,28vh)] xl:text-[min(24rem,28vh)] text-text-brown dark:text-[#dac8ab]"
                style={{ letterSpacing: '0.08em' }}
              >
                <svg
                  width="100%"
                  height="1em"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ overflow: 'visible', display: 'block' }}
                  shapeRendering="geometricPrecision"
                  textRendering="geometricPrecision"
                >
                  <text
                    x="50%"
                    y="0.8em"
                    textAnchor="middle"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="0.35"
                    style={{
                      paintOrder: 'stroke fill',
                      fontFamily: 'Bebas Neue, Anton, Impact, "Arial Black", sans-serif',
                      fontWeight: 700,
                      letterSpacing: '0.08em'
                    }}
                  >
                    {typedText}
                  </text>
                </svg>
              </div>
            </motion.div>

            {/* Outline-only duplicate positioned exactly on top (SVG, true outline) */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="pointer-events-none absolute inset-0 z-10 hidden md:flex items-center justify-center"
            >
              <div
                className="font-bold leading-none text-center text-[7rem] sm:text-[10rem] md:text-[min(16rem,26vh)] lg:text-[min(20rem,28vh)] xl:text-[min(24rem,28vh)]"
                style={{ letterSpacing: '0.08em' }}
              >
                <svg
                  width="100%"
                  height="1em"
                  xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible', display: 'block' }}
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
                >
                  <defs>
                    {/* Outside-only outline with slight inner overlap to avoid seams */}
                    <filter id="hajime-outline" filterUnits="userSpaceOnUse" x="-150%" y="-150%" width="400%" height="400%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="dilate" />
            {/* Slightly increase inner overlap to cover anti-aliasing fringe */}
            <feMorphology in="SourceAlpha" operator="erode" radius="0.85" result="eroded" />
                      <feComposite in="dilate" in2="eroded" operator="out" result="ring" />
                      <feFlood floodColor={isDark ? '#dac8ab' : '#342824'} result="color" />
                      <feComposite in="color" in2="ring" operator="in" result="coloredRing" />
                      <feMerge>
                        <feMergeNode in="coloredRing" />
                      </feMerge>
                    </filter>
                  </defs>
                  <text
                    x="50%"
                    y="0.8em"
                    textAnchor="middle"
                    fill="#000"
                    filter="url(#hajime-outline)"
                    style={{
                      fontFamily: 'Bebas Neue, Anton, Impact, "Arial Black", sans-serif',
                      fontWeight: 700,
                      letterSpacing: '0.08em'
                    }}
                  >
                    {typedText}
                  </text>
                </svg>
              </div>
            </motion.div>
          </div>
        )}

        {/* Full name below HAJIME (simple slide into final position on reveal) */}
        {revealHajime && (
          <motion.div
            layoutId="full-name"
            layout
            transition={{ type: 'spring', stiffness: 240, damping: 32 }}
            className="mt-3 md:mt-1 mb-4 md:mb-4 text-center relative z-20 w-full flex justify-center"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: nameShrink ? 0.62 : 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              style={{ transformOrigin: 'top center', willChange: 'transform' }}
            >
              <h2 className="font-game font-bold leading-none whitespace-nowrap tracking-wide text-text-brown dark:text-text-cream text-center text-2xl md:text-3xl lg:text-4xl">
                Jaime Dela Cruz III
              </h2>
            </motion.div>
          </motion.div>
        )}

        {/* Game-style subtitle - EXTRA TIGHT tracking */}
        {revealHajime && (
          <motion.div
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5 text-center relative z-10"
          >
            <p className="text-sm md:text-base lg:text-lg font-game font-black tracking-[0.15em] text-text-brown dark:text-text-cream uppercase transform scale-y-110">
              AUTOMATION SPECIALIST / DEVELOPER / DESIGNER
            </p>
          </motion.div>
        )}

        {/* Stats + quick access (replaces the two CTA buttons) */}
        {revealHajime && <QuickAccess />}
      </div>

  {/* Bokeh animations removed */}

      {/* Hero image - BRUSH STROKE PAINT REVEAL EFFECT.
          z-[2]: above the page-wide loop canvas (z-1), below the outlined title (z-10). */}
    {revealHajime && (
  <div className="absolute bottom-0 right-0 z-[2] overflow-hidden hidden md:block">
          <motion.div
            className="relative w-96 h-[30rem] md:w-[32rem] md:h-[38rem] lg:w-[min(40rem,74vh)] lg:h-[min(48rem,88vh)] xl:w-[min(48rem,80vh)] xl:h-[min(56rem,94vh)]"
          >
          {/* Base image - COMPLETELY HIDDEN - no image visible initially */}
          
          {/* Big Brush Strokes Coming from Bottom - Alternating Left/Right */}
      {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 overflow-hidden"
              initial={{ 
                clipPath: i % 2 === 0 
                  ? `polygon(-25% ${100 - i * 12.5}%, -25% ${100 - i * 12.5}%, -25% ${100 - i * 12.5 - 15}%, -25% ${100 - i * 12.5 - 15}%)` // Left to Right - From bottom
                  : `polygon(125% ${100 - i * 12.5}%, 125% ${100 - i * 12.5}%, 125% ${100 - i * 12.5 - 15}%, 125% ${100 - i * 12.5 - 15}%)` // Right to Left - From bottom
              }}
              animate={{ 
                clipPath: i % 2 === 0 
                  ? `polygon(-25% ${100 - i * 12.5 + Math.sin(i) * 3}%, 125% ${100 - i * 12.5 + Math.cos(i) * 4}%, 125% ${100 - i * 12.5 - 15 + Math.sin(i + 1) * 3}%, -25% ${100 - i * 12.5 - 15 + Math.cos(i + 2) * 4}%)` // Sweep Left to Right
                  : `polygon(125% ${100 - i * 12.5 + Math.sin(i) * 3}%, -25% ${100 - i * 12.5 + Math.cos(i) * 4}%, -25% ${100 - i * 12.5 - 15 + Math.sin(i + 1) * 3}%, 125% ${100 - i * 12.5 - 15 + Math.cos(i + 2) * 4}%)` // Sweep Right to Left
              }}
              transition={{
        duration: 0.167,
        // Delay hero image ~1s after other elements load (last element delay ~1.2s)
        delay: 0.8 + i * 0.167,
                ease: "linear",
              }}
              onAnimationStart={() => {
                if (i === 0) {
                  firstStrokeStarted.current = true
                  if (heroImgLoaded.current && !showLines) setShowLines(true)
                }
              }}
              onAnimationComplete={() => {
                // Only announce readiness after the image is confirmed loaded
                if (i === 7 && !heroReadySent.current && heroImgLoaded.current) {
                  heroReadySent.current = true
                  try { window.dispatchEvent(new CustomEvent('hero:ready')) } catch (e) {}
                }
              }}
            >
              <img 
                src="/assets/hero.jpg" 
                alt="Hero image" 
                className="w-full h-full object-cover"
                style={{
                  filter: `brightness(${0.99 + (i % 2) * 0.005}) contrast(${1.005 + (i % 2) * 0.005})`,
                }}
                onLoad={() => {
                  heroImgLoaded.current = true
                  if (firstStrokeStarted.current && !showLines) setShowLines(true)
                  if (!heroReadySent.current) {
                    heroReadySent.current = true
                    try { window.dispatchEvent(new CustomEvent('hero:ready')) } catch (e) {}
                  }
                }}
              />
            </motion.div>
          ))}
          </motion.div>
        </div>
      )}
  </LayoutGroup>
  </section>
  )
}