import React from 'react'
import { motion } from 'framer-motion'
import { LuLinkedin, LuGithub, LuMail, LuArrowRight } from 'react-icons/lu'
import { HEADLINE } from './IntroRun'
import { StackRow, useIntroDone } from './HomeIntro'
import QuickAccess from './QuickAccess'
import useIsDesktop from '../hooks/useIsDesktop'

// Home below the lg breakpoint: photo fading into the page, kicker, the
// headline, one line, round socials and two stacked actions, then the stack
// strip and the quick-access links. The desktop HomeIntro + Hero are hidden
// at this size.
const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaimedelacruziii/', icon: LuLinkedin },
  { label: 'GitHub', href: 'https://github.com/hajiwari', icon: LuGithub },
  { label: 'Email', href: 'mailto:connect.jaimedelacruziii@gmail.com', icon: LuMail },
]

const ease = [0.22, 1, 0.36, 1]

export default function MobileHome(){
  const ready = useIntroDone()
  const desktop = useIsDesktop()
  const show = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.6, ease, delay },
  })
  const h1 = 'mt-3 font-heading text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-text-brown dark:text-text-cream sm:text-6xl'
  const [first, second] = ['Leads in.', 'Booked calls']
  const content = <>{first}<br />{second} <span className="text-brown-400">out.</span></>

  return (
    <div className="relative z-10 px-5 pb-10 pt-20 text-center lg:hidden">
      {/* Photo, trimmed to the bust and faded into the page at the bottom. */}
      <motion.div
        {...show(0.05)}
        className="relative mx-auto h-72 w-72 overflow-hidden sm:h-80 sm:w-80 [mask-image:radial-gradient(ellipse_62%_58%_at_50%_42%,black_62%,transparent_100%)]"
      >
        <img
          src="/assets/hero.jpg"
          alt="Jaime Dela Cruz III"
          className="absolute bottom-0 left-1/2 h-[23rem] w-auto max-w-none -translate-x-1/2 sm:h-[26rem]"
          decoding="async"
        />
      </motion.div>

      <motion.p {...show(0.15)} className="mt-1 relative text-xs font-semibold uppercase tracking-[0.25em] text-brown-400">
        Automation specialist
      </motion.p>

      {/* The headline is the intro's landing spot on small screens. */}
      {ready && !desktop
        ? <motion.h1 layoutId="headline" transition={{ layout: { duration: 0.85, ease } }} className={h1} aria-label={HEADLINE}>{content}</motion.h1>
        : <h1 className={`${h1} ${ready ? '' : 'invisible'}`} aria-label={HEADLINE}>{content}</h1>}

      <motion.p {...show(0.4)} className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-text-gray dark:text-text-cream/70">
        I build the funnels, CRM flows and automations that turn every ad click into a booked call.
      </motion.p>

      <motion.div {...show(0.5)} className="mt-6 flex justify-center gap-3">
        {socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-text-brown/15 bg-white/70 text-text-brown shadow-sm dark:border-text-cream/15 dark:bg-white/5 dark:text-text-cream"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        ))}
      </motion.div>

      <motion.div {...show(0.6)} className="mx-auto mt-6 flex max-w-xs flex-col gap-3">
        <a href="#contact" className="rounded-xl bg-text-brown px-5 py-3.5 text-sm font-semibold text-text-cream no-underline shadow-md dark:bg-brown-400 dark:text-darker-bg">
          Get in touch
        </a>
        <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-xl border border-text-brown/25 px-5 py-3.5 text-sm font-semibold text-text-brown no-underline dark:border-text-cream/25 dark:text-text-cream">
          View projects <LuArrowRight className="h-4 w-4" />
        </a>
      </motion.div>

      <motion.div {...show(0.7)} className="mt-10 flex items-center overflow-hidden rounded-2xl surface text-left ring-1 ring-text-brown/10 shadow-sm dark:ring-text-cream/10">
        <div className="shrink-0 border-r border-text-brown/10 px-4 py-3.5 dark:border-text-cream/10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brown-400">The stack</p>
        </div>
        <StackRow />
      </motion.div>

      <div className="mt-6">
        <QuickAccess />
      </div>
    </div>
  )
}
