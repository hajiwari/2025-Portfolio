import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SiGithub, SiLinkedin, SiUpwork, SiViber, SiWhatsapp, SiGooglemeet } from 'react-icons/si'
import { createPortal } from 'react-dom'
import { LuX, LuCalendarClock } from 'react-icons/lu'

// Messages go through FormSubmit (formsubmit.co): free, no account, no key,
// no monthly cap. The first message ever sent triggers a one-time
// "Activate Form" email to the inbox below.
const INBOX = 'connect.jaimedelacruziii@gmail.com'
const PHONE = '+63 993-559-6199'
const CHATS = [
  { label: 'Viber', href: 'viber://chat?number=%2B639935596199', icon: SiViber, bg: 'bg-[#7360f2]' },
  { label: 'WhatsApp', href: 'https://wa.me/639935596199', icon: SiWhatsapp, bg: 'bg-[#25d366]' },
]
// Google Calendar appointment schedule (booking page). Each booking adds a
// Google Meet link automatically. Paste the schedule's share link here.
const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2urLo9s7WNQPuqHHh08dlLhfdqljYiJvLK8H7hDs07wK0loQZ188dT-L-XEigz_seAQoWXSLj-'

function BookingModal({ onClose }){
  React.useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  const src = BOOKING_URL && `${BOOKING_URL}${BOOKING_URL.includes('?') ? '&' : '?'}gv=true`
  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-label="Schedule a call" onClick={e => e.stopPropagation()} className="flex h-[min(90vh,46rem)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-3">
          <SiGooglemeet className="h-5 w-5 text-[#00897b]" />
          <div className="flex-1"><p className="text-sm font-bold text-slate-900">Schedule a call with Jaime</p><p className="text-xs text-slate-500">60 minutes · Google Meet link is added to your invite</p></div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-slate-500 hover:text-slate-900"><LuX className="h-5 w-5" /></button>
        </div>
        {src ? (
          <iframe src={src} title="Book a call" className="w-full flex-1 border-0" />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center text-slate-600">
            <LuCalendarClock className="h-10 w-10 text-slate-400" />
            <p className="max-w-sm text-sm">The booking calendar is being set up. Email <a className="font-semibold underline" href={`mailto:${INBOX}`}>{INBOX}</a> and I'll send times that work.</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

const NEEDS = ['Automation & integrations', 'CRM / GoHighLevel setup', 'Funnels & landing pages', 'Internal tool or dashboard', 'Ongoing ops support']
const ROLES = ['Project', 'Part-time', 'Full-time']

export default function Contact(){
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)
  const [note, setNote] = useState('')
  const [needs, setNeeds] = useState([])
  const [role, setRole] = useState('Project')
  const [booking, setBooking] = useState(false)
  const toggle = n => setNeeds(v => (v.includes(n) ? v.filter(x => x !== n) : [...v, n]))

  const onSubmit = async (e) => {
    e.preventDefault()
    const f = new FormData(formRef.current)
    if (f.get('_honey')) return
    setStatus('sending')
    try {
      const company = f.get('company') || 'a company'
      const res = await fetch(`https://formsubmit.co/ajax/${INBOX}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Hiring inquiry: ${company} (${role})`,
          _template: 'table',
          _replyto: f.get('email'),
          Name: f.get('name'),
          Company: f.get('company'),
          'Work email': f.get('email'),
          Engagement: role,
          'Needs help with': needs.join(', ') || 'Not specified',
          Timeline: f.get('timeline'),
          Message: f.get('message'),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${res.status}`)
      setStatus('sent')
      formRef.current.reset(); setNeeds([]); setRole('Project')
    } catch (err) {
      setNote(String(err.message || ''))
      setStatus('error')
    }
  }

  const field = 'w-full p-3 rounded-lg border border-text-brown/20 dark:border-text-brown bg-white dark:bg-text-brown text-text-brown dark:text-text-cream placeholder:text-text-gray/60 dark:placeholder:text-text-cream/40 focus:outline-none focus:border-brown-600 focus:ring-1 focus:ring-brown-600 dark:focus:border-brown-400 dark:focus:ring-brown-400'
  const label = 'block text-sm font-medium text-text-brown dark:text-text-cream'
  const chip = on => `whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${on ? 'border-brown-400 bg-brown-400 text-darker-bg' : 'border-text-brown/20 text-text-brown hover:border-brown-400 dark:border-text-cream/20 dark:text-text-cream/80'}`

  return (
    <section id="contact" className="py-16 bg-white dark:bg-darker-bg">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="max-w-5xl mx-auto px-6"
      >
        <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream">GET IN TOUCH</h2>

        <div className="mt-8 grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Information */}
          <div>
            <h3 className="text-xl font-heading font-bold text-text-brown dark:text-text-cream">Contact Information</h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-center gap-3">
                {/* Email icon */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5 text-accent">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.917l-6.75 4.05a2.25 2.25 0 0 1-2.31 0l-6.75-4.05A2.25 2.25 0 0 1 2.25 6.993V6.75" />
                </svg>
                <a className="text-text-brown dark:text-text-cream hover:text-accent transition-colors" href={`mailto:${INBOX}`}>{INBOX}</a>
              </li>
              <li className="flex items-center gap-3">
                {CHATS.map(({ label, href, icon: Icon, bg }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={`Message me on ${label}`} title={label} className={`flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm transition-transform hover:-translate-y-0.5 ${bg}`}>
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
                <span className="text-text-brown dark:text-text-cream">{PHONE}</span>
              </li>
              {/* Social icons row */}
              <li className="pt-2">
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/hajiwari"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-text-brown dark:text-text-cream hover:text-accent transition-colors"
                  >
                    <SiGithub size={22} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jaimedelacruziii/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-text-brown dark:text-text-cream hover:text-accent transition-colors"
                  >
                    <SiLinkedin size={22} />
                  </a>
                  <a
                    href="https://www.upwork.com/freelancers/~01b5ccba82dca5ae62?mp_source=share"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Upwork"
                    className="text-text-brown dark:text-text-cream hover:text-accent transition-colors"
                  >
                    <SiUpwork size={22} />
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 rounded-2xl border border-text-brown/10 p-5 dark:border-text-cream/10">
              <p className="flex items-center gap-2 font-heading font-bold text-text-brown dark:text-text-cream"><SiGooglemeet className="h-5 w-5 text-[#00897b]" /> Prefer to talk it through?</p>
              <p className="mt-1 text-sm text-text-gray dark:text-text-cream/60">Pick a time on my calendar. You'll get a Google Meet invite right away.</p>
              <button type="button" onClick={() => setBooking(true)} className="mt-4 flex items-center gap-2 rounded-lg bg-text-brown px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brown-700 dark:bg-text-cream dark:text-darker-bg dark:hover:bg-white">
                <LuCalendarClock className="h-4 w-4" /> Schedule a call
              </button>
            </div>
          </div>

          {/* Right: Send a Message */}
          <div>
            <h3 className="text-xl font-heading font-bold text-text-brown dark:text-text-cream">Hiring? Tell me about the role</h3>
            <p className="mt-1 text-sm text-text-gray dark:text-text-cream/60">For teams and businesses looking for an automation or implementation specialist. I reply within one business day.</p>
            <form ref={formRef} onSubmit={onSubmit} className="mt-5 space-y-4">
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><label htmlFor="name" className={label}>Your name</label><input id="name" name="name" required autoComplete="name" className={field} /></div>
                <div className="space-y-2"><label htmlFor="company" className={label}>Company</label><input id="company" name="company" required autoComplete="organization" className={field} /></div>
              </div>
              <div className="space-y-2"><label htmlFor="email" className={label}>Work email</label><input id="email" type="email" name="email" required autoComplete="email" className={field} /></div>
              <fieldset className="space-y-2">
                <legend className={label}>What do you need help with?</legend>
                <div className="flex flex-wrap gap-2 pt-1">{NEEDS.map(n => <button key={n} type="button" aria-pressed={needs.includes(n)} onClick={() => toggle(n)} className={chip(needs.includes(n))}>{n}</button>)}</div>
              </fieldset>
              <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
                <fieldset className="space-y-2">
                  <legend className={label}>Engagement</legend>
                  <div className="flex gap-2 pt-1">{ROLES.map(r => <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className={chip(role === r)}>{r}</button>)}</div>
                </fieldset>
                <div className="space-y-2">
                  <label htmlFor="timeline" className={label}>Timeline</label>
                  <select id="timeline" name="timeline" className={field} defaultValue="Within a month">
                    <option>As soon as possible</option><option>Within a month</option><option>Next quarter</option><option>Just exploring</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className={label}>About the role or project</label>
                <textarea id="message" name="message" rows={4} required placeholder="What's the team, the tools you use today, and what should be running on its own a month from now?" className={`${field} resize-none`}></textarea>
              </div>
              <button type="submit" disabled={status === 'sending'} className="w-full bg-accent hover:bg-brown-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                {status === 'sending' ? 'Sending...' : 'Send inquiry'}
              </button>
              {status === 'sent' && (
                <p role="status" className="rounded-lg border border-green-300 bg-green-50 p-3 text-sm text-green-700 dark:border-green-700 dark:bg-green-900/40 dark:text-green-300">Thanks, your inquiry is in. I'll reply from {INBOX} within one business day.</p>
              )}
              {status === 'error' && (
                <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-700 dark:bg-red-900/40 dark:text-red-300">That didn't go through{note ? ` (${note})` : ''}. Email me directly at <a className="underline" href={`mailto:${INBOX}`}>{INBOX}</a>.</p>
              )}
            </form>
          </div>
        </div>
      </motion.div>
      {booking && <BookingModal onClose={() => setBooking(false)} />}
    </section>
  )
}
