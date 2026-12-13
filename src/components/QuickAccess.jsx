import React from 'react'
import { motion } from 'framer-motion'

// Compact "at a glance" block that sits inside the hero: one line of stats
// and a slim row of quick-access links to each part of the page.
const stats = [
  ['50+', 'client accounts'],
  ['6', 'funnel templates'],
  ['4', 'live web projects'],
  ['2018', 'designing since'],
]

const links = [
  { href: '#services', kicker: 'What I build', title: 'Services' },
  { href: '#systems', kicker: 'Back end', title: 'Automations' },
  { href: '#experience', kicker: 'Career', title: 'Experience' },
  { href: '#web', kicker: 'Front end', title: 'Web dev' },
  { href: '#design', kicker: 'Visuals', title: 'Design' },
  { href: '#contact', kicker: 'Next step', title: 'Work with me' },
]

const ease = [0.22, 1, 0.36, 1]

export default function QuickAccess(){
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease, delay: 0.3 }}
      className="relative z-20 w-full max-w-5xl"
    >
      <dl className="flex flex-wrap items-baseline justify-center gap-x-6 gap-y-1 text-sm text-text-gray dark:text-text-cream/65">
        {stats.map(([v, l]) => (
          <div key={l} className="flex items-baseline gap-1.5">
            <dd className="font-heading text-base font-bold text-text-brown dark:text-text-cream">{v}</dd>
            <dt>{l}</dt>
          </div>
        ))}
      </dl>

      <nav aria-label="Quick access" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {links.map(l => (
          <a
            key={l.href}
            href={l.href}
            className="group surface relative overflow-hidden rounded-xl px-4 py-2.5 text-left no-underline ring-1 ring-text-brown/10 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:ring-text-cream/10"
          >
            <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brown-400 transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brown-400">{l.kicker}</span>
            <span className="mt-0.5 flex items-center justify-between gap-2 text-sm font-heading font-semibold text-text-brown dark:text-text-cream">
              {l.title}
              <span aria-hidden className="text-text-gray transition-transform duration-300 group-hover:translate-x-1 dark:text-text-cream/60">→</span>
            </span>
          </a>
        ))}
      </nav>
    </motion.div>
  )
}
