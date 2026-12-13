import React from 'react'
import { motion } from 'framer-motion'
import { toolsByName } from '../data/tools'
import { HEADLINE, INTRO_KEY } from './IntroRun'
import useIsDesktop from '../hooks/useIsDesktop'

// Top of Home: the headliner, a contact shortcut and the stack strip (one
// seamless marquee row of the tools I use daily, split by hairline dividers).
const stack = [
  'GoHighLevel', 'Close CRM', 'Zapier', 'Meta Ads', 'Google Sheets', 'Slack', 'Stripe', 'Claude Code',
  'VS Code', 'GitHub', 'Vercel', 'React', 'Tailwind', 'Node.js', 'WordPress', 'Figma', 'Photoshop',
].filter(n => toolsByName[n])

const ease = [0.22, 1, 0.36, 1]

export function StackRow(){
  const half = (copy) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy > 0}>
      {stack.map(name => {
        const t = toolsByName[name]
        return (
          <li key={`${copy}-${name}`} className="flex items-center gap-2.5 whitespace-nowrap border-r border-text-brown/10 px-7 text-sm font-medium text-text-brown dark:border-text-cream/10 dark:text-text-cream">
            <img src={t.icon} alt="" className={`h-5 w-5 object-contain ${t.invert ? 'dark:invert' : ''}`} draggable={false} />
            {name}
          </li>
        )
      })}
    </ul>
  )
  return (
    <div className="marquee relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
      <div className="marquee-track flex w-max py-1" style={{ '--marquee-duration': `${stack.length * 3.2}s` }}>
        {half(0)}
        {half(1)}
      </div>
    </div>
  )
}

// True once the intro overlay is gone (or was skipped this session).
export function useIntroDone(){
  const [done, setDone] = React.useState(() => {
    if (typeof window === 'undefined') return true
    try { return !!window.__introDone || !!sessionStorage.getItem(INTRO_KEY) } catch { return true }
  })
  React.useEffect(() => {
    if (done) return
    const on = () => setDone(true)
    window.addEventListener('intro:done', on)
    return () => window.removeEventListener('intro:done', on)
  }, [done])
  return done
}

export default function HomeIntro(){
  const ready = useIntroDone()
  const desktop = useIsDesktop()
  const show = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.6, ease, delay },
  })
  const h1 = 'font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-text-brown dark:text-text-cream sm:text-5xl lg:text-6xl'
  return (
    <div className="relative z-10 hidden bg-white px-6 pb-2 pt-32 dark:bg-black lg:block lg:px-10 lg:pt-9">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            {/* Until the intro lifts, hold the space; then mount the shared
                headline so it glides here from the overlay. */}
            {ready && desktop
              ? <motion.h1 layoutId="headline" transition={{ layout: { duration: 0.85, ease } }} className={h1}>{HEADLINE}</motion.h1>
              : <h1 className={`${h1} ${ready ? '' : 'invisible'}`}>{HEADLINE}</h1>}
            <motion.p
              {...show(0.45)}
              className="mt-4 text-base lg:whitespace-nowrap text-text-gray dark:text-text-cream/70 sm:text-lg"
            >
              I build the funnels, CRM flows and automations that turn every ad click into a booked call.
            </motion.p>
          </div>
          <motion.a
            {...show(0.55)}
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-text-brown px-5 py-3 text-sm font-semibold text-text-cream no-underline shadow-md transition-transform hover:-translate-y-0.5 dark:bg-brown-400 dark:text-darker-bg"
          >
            Work with me →
          </motion.a>
        </div>

        <motion.div
          {...show(0.65)}
          className="mt-6 flex items-center overflow-hidden rounded-2xl surface ring-1 ring-text-brown/10 shadow-sm dark:ring-text-cream/10"
        >
          <div className="shrink-0 border-r border-text-brown/10 px-4 py-3.5 dark:border-text-cream/10 sm:px-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brown-400">The stack</p>
            <p className="mt-0.5 hidden whitespace-nowrap text-base font-heading sm:block font-bold text-text-brown dark:text-text-cream">Tools I ship with</p>
          </div>
          <StackRow />
        </motion.div>
      </div>
    </div>
  )
}
