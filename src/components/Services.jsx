import React from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ToolChip from './ToolChip'
import GhlWorkflow from './GhlWorkflow'
import { automations } from '../data/automations'

// Services: a plain table of what I build. Only the header animates. Each row
// opens a GoHighLevel-style builder that builds and runs that workflow.

const ease = [0.22, 1, 0.36, 1]

function DetailModal({ automation, onClose }){
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const { details } = automation
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[999999] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={automation.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.35, ease }}
        onClick={e => e.stopPropagation()}
        className="relative max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-t-2xl md:rounded-2xl surface p-4 md:p-5 shadow-2xl"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-text-gray hover:bg-text-brown/10 dark:text-text-cream/70 dark:hover:bg-text-cream/10">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="grid gap-5 md:grid-cols-[1.45fr_1fr] md:items-start">
          <GhlWorkflow automation={automation} />

          <div className="text-sm md:pr-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brown-400">Workflow</p>
            <h3 className="mt-1 pr-10 md:pr-0 text-xl md:text-2xl font-heading font-bold text-text-brown dark:text-text-cream">{automation.title}</h3>

            <h4 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-gray dark:text-text-cream/60">Trigger</h4>
            <p className="mt-1.5 leading-relaxed text-text-brown dark:text-text-cream/90">{details.trigger}</p>

            <h4 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-gray dark:text-text-cream/60">What runs</h4>
            <ol className="mt-2 space-y-2">
              {details.steps.map((s, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-text-brown dark:text-text-cream/90">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brown-100 dark:bg-brown-950 text-[10px] font-bold text-brown-700 dark:text-brown-300">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>

            <div className="mt-4 rounded-xl border border-green-600/30 bg-green-500/10 p-3 leading-relaxed text-text-brown dark:text-text-cream/90">
              <span className="font-semibold text-green-700 dark:text-green-400">Result: </span>{details.outcome}
            </div>

            <h4 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-gray dark:text-text-cream/60">Built with</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {automation.tools.map(t => <ToolChip key={t} name={t} />)}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}

export default function Services(){
  const [open, setOpen] = React.useState(null)
  const close = React.useCallback(() => setOpen(null), [])

  return (
    <section id="services" className="py-14 bg-brown-100 dark:bg-dark-bg">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* The only animated part: the header */}
        <div className="overflow-hidden">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brown-400"
          >
            What I build
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: '100%' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="mt-1 text-2xl md:text-4xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream"
          >
            SERVICES
          </motion.h2>
        </div>
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="mt-3 block h-px origin-left bg-text-brown/25 dark:bg-text-cream/25"
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-3 max-w-2xl md:max-w-none md:w-1/2 md:pr-14 text-sm md:text-base leading-relaxed text-text-gray dark:text-text-cream/75"
        >
          Marketing back ends for agencies and local businesses, built once and left running. Open any row to watch its workflow build and run.
        </motion.p>

        {/* Static table */}
        <div className="mt-8 surface rounded-2xl ring-1 ring-text-brown/10 dark:ring-text-cream/10 overflow-hidden">
          <div className="hidden md:grid grid-cols-[3rem_1.1fr_1.6fr_1.2fr_9rem] gap-6 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-text-gray dark:text-text-cream/50 border-b border-text-brown/10 dark:border-text-cream/10">
            <span>#</span><span>Service</span><span>What you get</span><span>Tools</span><span />
          </div>
          <ul>
            {automations.map((a, i) => (
              <li key={a.id} className="border-b border-text-brown/10 dark:border-text-cream/10 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(a)}
                  className="group grid w-full grid-cols-1 md:grid-cols-[3rem_1.1fr_1.6fr_1.2fr_9rem] items-center gap-2 md:gap-6 px-6 py-5 text-left transition-colors duration-200 hover:bg-text-brown/[0.04] dark:hover:bg-text-cream/[0.04]"
                >
                  <span className="font-heading text-sm font-bold tabular-nums text-brown-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-heading font-semibold text-text-brown dark:text-text-cream">{a.title}</span>
                  <span className="text-sm leading-relaxed text-text-gray dark:text-text-cream/75">{a.summary}</span>
                  <span className="flex flex-wrap gap-1.5">{a.tools.map(t => <ToolChip key={t} name={t} />)}</span>
                  <span className="text-xs font-semibold text-brown-400 md:text-right whitespace-nowrap">
                    View workflow <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-sm text-text-gray dark:text-text-cream/70">
          Need a flow that isn’t here? <a href="#contact" className="font-semibold text-text-brown dark:text-text-cream underline-offset-4 hover:underline">Tell me what keeps falling through the cracks →</a>
        </p>
      </div>

      <AnimatePresence>
        {open && <DetailModal key={open.id} automation={open} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
