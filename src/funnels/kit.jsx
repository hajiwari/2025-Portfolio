import React from 'react'
import {
  LuVolume2, LuVolumeX, LuClock, LuPhone, LuVideo, LuChevronLeft, LuChevronRight, LuGlobe, LuCheck,
  LuChevronDown, LuLock, LuCalendarDays,
} from 'react-icons/lu'

// Shared pieces for the brandless funnel rebuilds. Photos are Unsplash
// samples, hotlinked from their CDN. Every form stops at a demo step: nothing
// is posted anywhere.

export const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const FONTS_HREF = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,600;0,700;0,800;1,500;1,700&family=Poppins:wght@400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=Permanent+Marker&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap'

export const DISCLAIMER = 'This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc.'

export function Stars({ className = 'text-amber-400', size = 'h-4 w-4' }){
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label="5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${size} fill-current`}><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" /></svg>
      ))}
    </span>
  )
}

export function Avatar({ name, className = 'bg-slate-700' }){
  return <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${className}`}>{name[0]}</span>
}

// Generic wordmark in place of a client logo.
export function Mark({ icon: Icon, name, sub, className = '', iconClass = '' }){
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {Icon && <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconClass}`}><Icon className="h-5 w-5" /></span>}
      <span className="text-left leading-none">
        <span className="block font-extrabold tracking-tight">{name}</span>
        {sub && <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.2em] opacity-70">{sub}</span>}
      </span>
    </span>
  )
}

// Seamless sideways marquee (same technique as the portfolio's tool strip).
export function Marquee({ children, seconds = 40, className = '', reverse = false }){
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className={`marquee-track flex w-max ${reverse ? 'marquee-reverse' : ''}`} style={{ '--marquee-duration': `${seconds}s` }}>
        <div className="flex shrink-0 gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden>{children}</div>
      </div>
    </div>
  )
}

// Sales video stand-in: a two-person call recording with a caption line that
// runs while "playing". Two looks: the small unmute pill, or the big blue
// autoplay overlay.
const CAPTIONS = ['so here is what we found', 'when we tested it ourselves', 'the results came in fast', 'and that is why it works', 'let me walk you through it']
export function VideoMock({ left, right, look = 'pill', pill = 'bg-black/70 text-white', frame = 'bg-black', caption = CAPTIONS, className = '', single }){
  const [on, setOn] = React.useState(false)
  const [i, setI] = React.useState(0)
  React.useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % caption.length), 1600)
    return () => clearInterval(t)
  }, [caption.length])
  return (
    <div className={`relative overflow-hidden ${frame} ${className}`}>
      <div className={`grid ${single ? '' : 'grid-cols-2'} gap-1 px-0 pt-8 sm:pt-10`}>
        <img src={left} alt="" className="aspect-[4/3] w-full object-cover" />
        {!single && <img src={right} alt="" className="aspect-[4/3] w-full object-cover" />}
      </div>
      <p className="py-5 text-center text-sm font-semibold text-white sm:text-base">{caption[i]}</p>
      {look === 'pill' && (
        <button type="button" onClick={() => setOn(v => !v)} className={`absolute left-3 top-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ring-1 ring-white/60 ${pill}`}>
          {on ? <LuVolume2 className="h-4 w-4" /> : <LuVolumeX className="h-4 w-4" />} {on ? 'Sound on (demo)' : 'Click to Unmute'}
        </button>
      )}
      {look === 'overlay' && !on && (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 flex items-center justify-center">
          <span className="flex w-[52%] flex-col items-center gap-2 rounded-xl border-2 border-white/80 bg-blue-600/80 px-4 py-6 text-center text-white backdrop-blur-[2px]">
            <LuVolumeX className="h-8 w-8" />
            <span className="text-base font-bold leading-snug sm:text-xl">Your Video Is Playing<br />Click To Unmute</span>
          </span>
        </button>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><div className="h-full w-1/3 animate-[grow_30s_linear_infinite] bg-red-500" /></div>
    </div>
  )
}

// Two-step contact capture used before most bookings.
export function Field({ label, type = 'text', placeholder, className = '', inputClass = '' }){
  return (
    <label className={`block ${className}`}>
      {label && <span className="mb-1 block text-xs font-semibold">{label}</span>}
      <input type={type} placeholder={placeholder || label} autoComplete="off" className={`w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-500 ${inputClass}`} />
    </label>
  )
}

export function DemoNote({ className = 'text-slate-400' }){
  return <p className={`mt-3 flex items-center justify-center gap-1.5 text-[11px] ${className}`}><LuLock className="h-3 w-3" /> Demo build: nothing you type is sent</p>
}

// Calendly-style booking widget: info panel, month grid, time slots, details,
// confirmation. Calls onBooked when finished.
const SLOTS = ['8:00am', '8:30am', '9:00am', '9:30am', '10:00am', '10:30am', '11:00am', '1:00pm', '2:30pm']
export function Calendar({ title, host, duration = '30 min', via = 'Phone call', note, accent = '#0069ff', logo, onBooked, ribbon, className = '' }){
  const today = React.useMemo(() => new Date(), [])
  const [month, setMonth] = React.useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [day, setDay] = React.useState(null)
  const [time, setTime] = React.useState(null)
  const [stage, setStage] = React.useState('pick')
  const first = month.getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const open = d => {
    const dt = new Date(month.getFullYear(), month.getMonth(), d)
    return dt > today && dt.getDay() !== 0 && dt.getDay() !== 6
  }
  const label = day && new Date(month.getFullYear(), month.getMonth(), day).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  const thisMonth = month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear()
  const shift = n => { setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1)); setDay(null); setTime(null) }

  return (
    <div className={`relative mx-auto w-full max-w-4xl overflow-hidden rounded-lg border border-slate-200 bg-white text-left font-[Inter] text-slate-800 shadow-[0_6px_30px_-12px_rgba(0,0,0,.25)] ${className}`}>
      {ribbon && <span className="absolute -right-9 top-5 z-10 w-36 rotate-45 bg-slate-600 py-1 text-center text-[9px] font-bold uppercase leading-tight text-white">{ribbon}</span>}
      <div className="grid md:grid-cols-[0.85fr_1.15fr]">
        <div className="border-b border-slate-200 p-6 md:border-b-0 md:border-r">
          {logo && <div className="mb-5 border-b border-slate-200 pb-5 text-center">{logo}</div>}
          {host && <p className="text-sm font-semibold text-slate-500">{host}</p>}
          <h3 className="mt-1 text-2xl font-bold leading-tight text-slate-900">{title}</h3>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-500"><LuClock className="h-4 w-4" />{duration}</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500">{via.includes('ideo') ? <LuVideo className="h-4 w-4" /> : <LuPhone className="h-4 w-4" />}{via}</p>
          {label && <p className="mt-2 flex items-center gap-2 text-sm font-semibold" style={{ color: accent }}><LuCalendarDays className="h-4 w-4" />{label}{time ? `, ${time}` : ''}</p>}
          {note && <p className="mt-4 text-sm leading-relaxed text-slate-600">{note}</p>}
        </div>

        <div className="min-h-[24rem] p-6">
          {stage === 'done' && (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full text-white" style={{ background: accent }}><LuCheck className="h-7 w-7" /></span>
              <p className="mt-4 text-xl font-bold">You are scheduled</p>
              <p className="mt-1 text-sm text-slate-500">{label}, {time}</p>
              <p className="mt-3 text-xs text-slate-400">Demo build: no invite is sent.</p>
            </div>
          )}
          {stage === 'details' && (
            <form onSubmit={e => { e.preventDefault(); setStage('done'); onBooked && setTimeout(onBooked, 1100) }} className="space-y-3">
              <button type="button" onClick={() => setStage('pick')} className="mb-1 flex items-center gap-1 text-sm font-semibold" style={{ color: accent }}><LuChevronLeft className="h-4 w-4" /> Back</button>
              <p className="text-lg font-bold">Enter details</p>
              <Field label="Name *" />
              <Field label="Email *" type="email" />
              <Field label="Phone number *" type="tel" />
              <button type="submit" className="rounded-full px-6 py-2.5 text-sm font-semibold text-white" style={{ background: accent }}>Schedule event</button>
              <DemoNote className="justify-start text-slate-400" />
            </form>
          )}
          {stage === 'pick' && (
            <div className={`grid gap-5 ${day ? 'lg:grid-cols-[1fr_9.5rem]' : ''}`}>
              <div>
                <p className="text-lg font-bold">Select a Date &amp; Time</p>
                <div className="mt-4 flex items-center justify-center gap-6 text-sm font-semibold">
                  <button type="button" disabled={thisMonth} onClick={() => shift(-1)} aria-label="Previous month" className="rounded-full p-1.5 disabled:opacity-30" style={{ color: accent }}><LuChevronLeft className="h-4 w-4" /></button>
                  <span>{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  <button type="button" onClick={() => shift(1)} aria-label="Next month" className="rounded-full p-1.5" style={{ color: accent, background: `${accent}14` }}><LuChevronRight className="h-4 w-4" /></button>
                </div>
                <div className="mt-3 grid grid-cols-7 text-center text-[10px] font-semibold uppercase text-slate-500">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d} className="py-1">{d}</span>)}
                </div>
                <div className="grid grid-cols-7 gap-y-1 text-center">
                  {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
                  {Array.from({ length: days }, (_, i) => {
                    const d = i + 1, ok = open(d), sel = d === day
                    return (
                      <button key={d} type="button" disabled={!ok} onClick={() => { setDay(d); setTime(null) }}
                        className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm ${sel ? 'font-bold text-white' : ok ? 'font-bold' : 'text-slate-300'}`}
                        style={sel ? { background: accent } : ok ? { color: accent, background: `${accent}14` } : undefined}>
                        {d}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-4 text-xs font-semibold text-slate-600">Time zone</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><LuGlobe className="h-3.5 w-3.5" /> Eastern Time - US &amp; Canada</p>
              </div>
              {day && (
                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-600">{label?.split(',')[0]}</p>
                  <div className="max-h-[19rem] space-y-2 overflow-y-auto pr-1">
                    {SLOTS.map(t => (
                      <button key={t} type="button" onClick={() => { setTime(t); setStage('details') }} className="w-full rounded-md border py-2.5 text-sm font-bold transition-colors hover:text-white" style={{ borderColor: `${accent}80`, color: accent }}
                        onMouseEnter={e => { e.currentTarget.style.background = accent; e.currentTarget.style.color = '#fff' }}
                        onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.color = accent }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Faq({ items, className = '', itemClass = 'border border-slate-200 bg-white', open: start = -1 }){
  const [open, setOpen] = React.useState(start)
  return (
    <div className={`space-y-2.5 ${className}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={`rounded-md ${itemClass}`}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold">
            <span className="flex items-center gap-2"><LuChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? '' : '-rotate-90'}`} />{q}</span>
          </button>
          {open === i && <p className="px-10 pb-4 text-sm opacity-75">{a}</p>}
        </div>
      ))}
    </div>
  )
}

// Radio-list quiz step used by several opt-ins.
export function RadioList({ options, value, onPick, dot = '#1f2937', className = '' }){
  return (
    <div className={`space-y-2 ${className}`}>
      {options.map(o => (
        <button key={o} type="button" onClick={() => onPick(o)} className="flex w-full items-center gap-3 text-left text-sm">
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-400">
            {value === o && <span className="h-2 w-2 rounded-full" style={{ background: dot }} />}
          </span>
          {o}
        </button>
      ))}
    </div>
  )
}

export function Check({ className = 'text-emerald-500' }){
  return <LuCheck className={`h-4 w-4 shrink-0 ${className}`} />
}

// Scroll to an element in whatever document the click came from (the funnels
// render inside an iframe, so window.* would scroll the portfolio instead).
export const jump = id => e => {
  e.preventDefault()
  e.currentTarget.ownerDocument.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Short application, then the calendar. Used where the live page embedded a
// survey-plus-booking widget.
export function ApplyThenBook({ questions, accent = '#1d4ed8', title = 'Strategy session', host, note, button = 'Continue', className = '', onBooked }){
  const [step, setStep] = React.useState(0)
  const [ans, setAns] = React.useState({})
  const total = questions.length + 1
  if (step >= total) {
    return <Calendar title={title} host={host} note={note} accent={accent} duration="45 min" via="Video call" onBooked={onBooked} className={className} />
  }
  const q = questions[step - 1]
  return (
    <div className={`mx-auto w-full max-w-xl rounded-xl bg-white p-6 text-left text-slate-800 shadow-xl ${className}`}>
      <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
        <span>Step {step + 1} of {total + 1}</span>
        {step > 0 && <button type="button" onClick={() => setStep(s => s - 1)} className="hover:text-slate-600">← Back</button>}
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${((step + 1) / (total + 1)) * 100}%`, background: accent }} /></div>
      {step === 0 ? (
        <form onSubmit={e => { e.preventDefault(); setStep(1) }} className="mt-5 grid gap-3 sm:grid-cols-2">
          <Field label="First name *" />
          <Field label="Last name *" />
          <Field label="Email *" type="email" className="sm:col-span-2" />
          <Field label="Phone *" type="tel" className="sm:col-span-2" />
          <button type="submit" className="mt-1 rounded-md py-3 text-sm font-bold text-white sm:col-span-2" style={{ background: accent }}>{button}</button>
          <DemoNote className="text-slate-400 sm:col-span-2" />
        </form>
      ) : (
        <div className="mt-5">
          <p className="text-lg font-bold text-slate-900">{q[0]}</p>
          <div className="mt-4 grid gap-2.5">
            {q[1].map(o => (
              <button key={o} type="button" onClick={() => { setAns(a => ({ ...a, [step]: o })); setStep(s => s + 1) }}
                className="rounded-md border-2 px-4 py-3 text-left text-sm font-semibold transition-colors hover:text-white"
                style={ans[step] === o ? { background: accent, borderColor: accent, color: '#fff' } : { borderColor: '#e2e8f0' }}
                onMouseEnter={e => { e.currentTarget.style.background = accent; e.currentTarget.style.borderColor = accent }}
                onMouseLeave={e => { if (ans[step] !== o) { e.currentTarget.style.background = ''; e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '' } }}>
                {o}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
