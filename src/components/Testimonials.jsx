import React from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LuX } from 'react-icons/lu'

// Shoutouts from the team Slack, shown as screenshots. Some names are
// changed and client businesses are left out. The images are rendered from
// src/dev/TestimonialShots.jsx (run `vite dev`, open /?shots=testimonials).

const ease = [0.22, 1, 0.36, 1]
const SHOTS = [
  { src: '/testimonials/shoutout-1.webp', w: 1280, h: 624, alt: 'Austin on Slack: "The quality of leads is incredible." Big shoutout to Jaime, great positive early signs for our plumbing client.' },
  { src: '/testimonials/shoutout-3.webp', w: 1280, h: 560, alt: 'Austin on Slack: Big shoutout to Jaime! Built a phenomenal way to reactivate old clients. Going to be a huge help for the company.' },
  { src: '/testimonials/shoutout-2.webp', w: 1280, h: 858, alt: 'Austin on Slack thanking Jaime for stepping up and taking ownership with clients while the team was away for 10 days.' },
  { src: '/testimonials/shoutout-4.webp', w: 1280, h: 870, alt: 'Marcus on Slack: First few days turning ads on, "pickup rate has been very good." Big shoutout to Jaime on a successful launch.' },
  { src: '/testimonials/shoutout-5.webp', w: 1280, h: 330, alt: 'Nina on Slack: a big shoutout to Jaime for getting a new cleaning client launched so quickly.' },
]

function Zoom({ shot, onClose }){
  React.useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
      <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-white/80 hover:text-white"><LuX className="h-7 w-7" /></button>
      <motion.img initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={{ duration: 0.25, ease }} src={shot.src} alt={shot.alt}
        className="max-h-[90vh] w-auto max-w-[min(95vw,64rem)] rounded-lg shadow-2xl ring-1 ring-white/10" />
    </motion.div>,
    document.body
  )
}

export default function Testimonials(){
  const [open, setOpen] = React.useState(null)
  return (
    <section id="testimonials" className="relative py-14">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="md:w-1/2 md:pr-14 md:text-right">
          <h2 className="text-2xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream md:text-3xl">TESTIMONIALS</h2>
          <p className="mt-1 text-sm text-text-gray dark:text-text-cream/60">Shoutouts from the team Slack. Some names changed, client names left out.</p>
        </div>
        <div className="mt-8 gap-4 md:columns-2">
          {SHOTS.map((s, i) => (
            <motion.button
              key={s.src}
              type="button"
              onClick={() => setOpen(s)}
              aria-label={`Open screenshot: ${s.alt}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
              className="group mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-xl bg-[#1a1d21] shadow-lg ring-1 ring-black/10 transition-shadow hover:shadow-2xl dark:ring-white/10"
            >
              <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]" />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>{open && <Zoom shot={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
