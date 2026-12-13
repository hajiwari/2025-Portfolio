import React from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  LuMousePointerClick, LuListFilter, LuMessagesSquare, LuCalendarCheck, LuTrophy, LuCheck,
} from 'react-icons/lu'
import LoopCanvas from './LoopCanvas'

// First-load intro. The headline writes itself word by word, a five-step
// pipeline pops in, then a glowing pulse runs it left to right, ticking each
// step. When it finishes the overlay lifts and the headline glides into its
// place at the top of Home (shared layoutId "headline", see HomeIntro).
// Plays once per browser session; click or any key skips. Fires 'intro:done'.

export const HEADLINE = 'Leads in. Booked calls out.'
export const INTRO_KEY = 'introSeen'

const steps = [
  { label: 'Ad click', icon: LuMousePointerClick, trigger: true },
  { label: 'Qualified', icon: LuListFilter },
  { label: 'Nurtured', icon: LuMessagesSquare },
  { label: 'Booked', icon: LuCalendarCheck },
  { label: 'Deal won', icon: LuTrophy },
]

const ease = [0.22, 1, 0.36, 1]
const WORD = 0.13 // s between headline words
const START = 1150 // ms before the pulse starts (words + nodes are in)
const STEP = 520 // ms per step
const HOLD = 850 // ms on success before lifting

function Node({ step, state, index }){
  const done = state === 'done'
  const active = state === 'active'
  const Icon = step.icon
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24, delay: 0.45 + index * 0.08 }}
      className="relative flex flex-col items-center"
    >
      <div
        className={`relative flex h-14 w-14 items-center justify-center border bg-white transition-[border-color,box-shadow,color] duration-300 dark:bg-[#1c1512] md:h-[4.5rem] md:w-[4.5rem] ${
          step.trigger ? 'rounded-l-[2.25rem] rounded-r-2xl' : 'rounded-2xl'} ${
          done ? 'border-green-500 text-green-600 shadow-[0_0_0_5px_rgba(34,197,94,0.12)] dark:text-green-400'
          : active ? 'border-brown-400 text-text-brown shadow-[0_0_0_6px_rgba(186,142,100,0.22)] dark:text-text-cream'
          : 'border-text-brown/15 text-text-brown shadow-sm dark:border-text-cream/15 dark:text-text-cream'}`}
      >
        <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.8} />
        {!step.trigger && <span className="absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-text-brown/30 bg-white dark:border-text-cream/30 dark:bg-[#1c1512]" />}
        <span className="absolute -right-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-text-brown/30 bg-white dark:border-text-cream/30 dark:bg-[#1c1512]" />
        <AnimatePresence>
          {done && (
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 20 }}
              className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white ring-4 ring-text-cream dark:ring-darker-bg"
            >
              <LuCheck className="h-3.5 w-3.5" strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <span className="mt-3 whitespace-nowrap text-xs font-medium text-text-brown dark:text-text-cream/90 md:text-sm">{step.label}</span>
    </motion.div>
  )
}

function Link({ state, index }){
  const filled = state === 'done'
  const running = state === 'active'
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.5, ease, delay: 0.55 + index * 0.08 }}
      className="relative mx-1.5 mt-7 h-[2px] flex-1 origin-left rounded-full bg-text-brown/15 dark:bg-text-cream/15 md:mt-9"
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full bg-green-500"
        initial={false}
        animate={{ width: filled || running ? '100%' : '0%' }}
        transition={{ duration: running ? STEP / 1000 : 0, ease: 'linear' }}
      />
      {running && (
        <motion.span
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500 shadow-[0_0_14px_4px_rgba(34,197,94,0.55)]"
          initial={{ left: '0%' }}
          animate={{ left: '100%' }}
          transition={{ duration: STEP / 1000, ease: 'linear' }}
        />
      )}
    </motion.div>
  )
}

export default function IntroRun(){
  const reduce = useReducedMotion()
  const n = steps.length
  const [show, setShow] = React.useState(() => {
    try { return !sessionStorage.getItem(INTRO_KEY) } catch { return false }
  })
  // -1 = waiting; 0..n-1 = pulse has reached that step; n = all done
  const [at, setAt] = React.useState(-1)
  const finish = React.useCallback(() => setShow(false), [])

  React.useEffect(() => {
    if (!show) {
      try { sessionStorage.setItem(INTRO_KEY, '1') } catch {}
      window.__introDone = true
      window.dispatchEvent(new CustomEvent('intro:done'))
    }
  }, [show])

  React.useEffect(() => {
    if (!show) return
    if (reduce) { const id = setTimeout(finish, 900); return () => clearTimeout(id) }
    const delay = at < 0 ? START : at < n ? STEP : HOLD
    const id = setTimeout(() => (at >= n ? finish() : setAt(s => s + 1)), delay)
    return () => clearTimeout(id)
  }, [show, at, n, reduce, finish])

  React.useEffect(() => {
    if (!show) return
    const bar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${bar}px`
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      window.removeEventListener('keydown', skip)
    }
  }, [show, finish])

  const complete = at >= n
  // Node i is done once the pulse has passed it; the trigger lights first.
  const nodeState = i => (complete || i < at ? 'done' : i === at ? 'active' : 'idle')
  // Link i (between node i and i+1) runs while the pulse travels it.
  const linkState = i => (complete || i < at - 1 ? 'done' : i === at - 1 ? 'active' : 'idle')
  const words = HEADLINE.split(' ')

  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease } }}
          onClick={finish}
          className="fixed inset-0 z-[100000] flex cursor-pointer items-center bg-text-cream dark:bg-darker-bg"
          role="presentation"
        >
          <LoopCanvas className="absolute inset-0" />

          <div className="relative mx-auto w-full max-w-[90rem] px-6 md:px-12">
            <motion.h1
              layoutId="headline"
              transition={{ layout: { duration: 0.85, ease } }}
              className="font-heading text-5xl font-extrabold leading-[1.02] tracking-tight text-text-brown dark:text-text-cream sm:text-6xl md:text-7xl lg:whitespace-nowrap lg:text-[4.25rem] xl:text-[4.75rem] 2xl:text-[5.5rem]"
              aria-label={HEADLINE}
            >
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="mr-[0.25em] inline-block"
                  initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.55, ease, delay: 0.1 + i * WORD }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.h1>

            <div className="mt-14 flex items-start md:mt-20">
              {steps.map((s, i) => (
                <React.Fragment key={s.label}>
                  <Node step={s} index={i} state={nodeState(i)} />
                  {i < n - 1 && <Link index={i} state={linkState(i)} />}
                </React.Fragment>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="mt-8 flex items-center justify-between text-xs font-medium text-text-gray dark:text-text-cream/70 md:text-sm"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  {!complete && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <AnimatePresence mode="wait">
                  <motion.span key={complete ? 'c' : 'r'} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }} className={complete ? 'text-green-600 dark:text-green-400' : ''}>
                    {complete ? 'Done. Hands-free.' : 'Running…'}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-[11px] opacity-60">click to skip</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
