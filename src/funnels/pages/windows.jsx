import React from 'react'
import { LuArrowRight, LuArrowLeft, LuSearch, LuClock, LuCalendar, LuGlobe, LuChevronLeft, LuChevronRight, LuCircleCheck, LuShieldCheck, LuThumbsUp } from 'react-icons/lu'
import { u, DemoNote, DISCLAIMER } from '../kit'

// Window replacement: four-step estimate quiz on a house photo, then a
// "last step" booking page with a three-panel calendar (details, month,
// time slots). Inter throughout, blue and green.

const BLUE = '#0451b4'
const GREEN = '#6abf4b'
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function Logo({ light }){
  return (
    <span className={`flex items-end gap-1 font-[Inter] leading-none ${light ? 'text-white' : ''}`}>
      <svg viewBox="0 0 40 30" className="h-8 w-10" aria-hidden><path d="M3 26 L18 6 L33 22" fill="none" stroke={light ? '#fff' : GREEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><g fill={light ? '#fff' : BLUE}><rect x="14" y="17" width="4" height="4" /><rect x="19" y="17" width="4" height="4" /><rect x="14" y="22" width="4" height="4" /><rect x="19" y="22" width="4" height="4" /></g></svg>
      <span className="text-left text-[17px] font-extrabold tracking-tight" style={light ? undefined : { color: BLUE }}><span className="block">Window</span><span className="block -mt-1">Co.</span></span>
    </span>
  )
}

function Footer(){
  return (
    <footer className="font-[Inter] text-white" style={{ background: BLUE }}>
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-6 py-10 sm:flex-row sm:gap-16">
        <Logo light />
        <div className="text-center text-[11px] leading-relaxed">
          <p>Copyright {new Date().getFullYear()}, Window Co. All rights reserved. {DISCLAIMER}</p>
          <p className="mt-3 flex justify-center gap-8 underline"><span>Privacy Policy</span><span>Terms &amp; Conditions</span></p>
        </div>
      </div>
    </footer>
  )
}

// Line icons for the first question, drawn to look like the original's.
const WindowIcon = () => <svg viewBox="0 0 48 56" className="h-16 w-14" fill="none" stroke="currentColor" strokeWidth="3"><rect x="4" y="4" width="40" height="48" /><rect x="9" y="9" width="30" height="38" /><path d="M24 9v38M9 26h30" /></svg>
const DoorIcon = () => <svg viewBox="0 0 48 56" className="h-16 w-14" fill="none" stroke="currentColor" strokeWidth="3"><path d="M2 54h8V4h28v50h8" /><path d="M14 54V8h20v46" /><circle cx="29" cy="32" r="1.6" fill="currentColor" /></svg>

const COUNTS = ['1 to 2', '3 to 5', '6 to 10', '10+']

function Main({ go }){
  const [step, setStep] = React.useState(0)
  const [ans, setAns] = React.useState({ type: '', count: '', street: '', city: '', zip: '', name: '', phone: '', email: '' })
  const [err, setErr] = React.useState('')
  const set = k => e => setAns(a => ({ ...a, [k]: e.target.value }))
  const need = [['type'], ['count'], ['street', 'city', 'zip'], ['name', 'phone', 'email']][step]
  const labels = { type: 'Project Type', count: 'Window count', street: 'Street', city: 'City', zip: 'Postal Code', name: 'Full name', phone: 'Phone', email: 'Email' }
  const next = () => {
    const miss = need.filter(k => !ans[k].trim())
    if (miss.length) return setErr(miss.map(k => `${labels[k]} is required`).join(' · '))
    setErr('')
    step === 3 ? go('book') : setStep(s => s + 1)
  }
  const input = 'w-full rounded border border-slate-300 px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-500 focus:border-[#0451b4]'

  return (
    <div className="min-h-screen bg-white font-[Inter]">
      <header className="flex justify-center py-3"><Logo /></header>
      <section className="relative overflow-hidden pb-40 pt-10">
        <img src={u('1583608205776-bfd35f0d9f83', 1800)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <h1 className="relative px-4 py-3 text-center text-xl font-bold text-white sm:text-[32px]" style={{ background: GREEN }}>Top-Rated Window Replacement Experts In Your Area</h1>
        <div className="relative mx-auto mt-20 flex min-h-[31rem] max-w-[31rem] flex-col overflow-hidden rounded-lg bg-white text-center shadow-2xl">
          <div className="flex-1 px-5 pt-8 sm:px-8">
            {step === 0 && <p className="mb-6 text-2xl font-bold" style={{ color: BLUE }}>Get Your FREE Estimate Now</p>}
            <p className="font-semibold" style={{ color: GREEN }}>Question {step + 1} of 4</p>
            <p className="mt-1 text-lg font-semibold text-slate-700">{['What best describes your project?', 'How many windows are you looking to replace?', 'Where is your project located?', 'Where should we send your estimate?'][step]}</p>

            {step === 0 && (
              <div className="mt-7 flex justify-center gap-14">
                {[['Windows', WindowIcon], ['Doors', DoorIcon]].map(([l, Icon]) => (
                  <button key={l} type="button" onClick={() => { setAns(a => ({ ...a, type: l })); setErr('') }} className={`w-[6.5rem] overflow-hidden rounded border-2 bg-white shadow transition-transform hover:-translate-y-0.5 ${ans.type === l ? 'border-[#0451b4]' : 'border-slate-200'}`}>
                    <span className="flex h-28 items-center justify-center text-black"><Icon /></span>
                    <span className="block py-2 text-sm font-bold text-white" style={{ background: ans.type === l ? BLUE : '#3a3a3a' }}>{l}</span>
                  </button>
                ))}
              </div>
            )}
            {step === 1 && (
              <div className="mt-6 space-y-3 text-left">
                {COUNTS.map(c => (
                  <label key={c} className="flex cursor-pointer items-center gap-3 text-[15px] text-slate-700">
                    <input type="radio" name="count" checked={ans.count === c} onChange={() => { setAns(a => ({ ...a, count: c })); setErr('') }} className="h-4 w-4 accent-[#0451b4]" />{c}
                  </label>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="mt-5 grid gap-4 text-left">
                <label className="flex items-center gap-2 rounded border border-slate-300 px-3"><LuSearch className="h-4 w-4 text-slate-500" /><input placeholder="Search address" className="w-full py-2.5 text-sm outline-none placeholder:text-slate-500" /></label>
                <input value={ans.street} onChange={set('street')} placeholder="Street*" className={input} />
                <div className="grid grid-cols-2 gap-4"><input value={ans.city} onChange={set('city')} placeholder="City*" className={input} /><input value={ans.zip} onChange={set('zip')} placeholder="Postal Code*" className={input} /></div>
                <span className="flex items-center justify-center gap-3 text-[10px] font-bold">
                  <span className="flex items-center gap-1 rounded-r-full bg-slate-900 py-1 pl-1 pr-3 text-white"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400"><LuThumbsUp className="h-3.5 w-3.5" /></span>TRUSTED</span>
                  <LuShieldCheck className="h-6 w-6 text-emerald-600" />
                </span>
              </div>
            )}
            {step === 3 && (
              <div className="mt-5 grid gap-4 text-left">
                <input value={ans.name} onChange={set('name')} placeholder="Full Name*" className={input} />
                <input value={ans.phone} onChange={set('phone')} type="tel" placeholder="Phone*" className={input} />
                <input value={ans.email} onChange={set('email')} type="email" placeholder="Email*" className={input} />
                <DemoNote className="text-center text-slate-400" />
              </div>
            )}
            {err && <p className="mt-4 text-xs text-red-500">{err}</p>}
          </div>
          <div className="mt-6 flex items-center justify-between px-6 py-4 text-white" style={{ background: BLUE }}>
            {step > 0 ? <button type="button" onClick={() => { setStep(s => s - 1); setErr('') }} className="flex items-center gap-1 font-bold"><LuArrowLeft className="h-4 w-4" /> Go Back</button> : <span />}
            <button type="button" onClick={next} className="flex items-center gap-1 font-bold">{step === 3 ? 'Get My Estimate' : 'Next'} <LuArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

// Three-panel booking widget: event details, month grid, time slots.
function Booker(){
  const today = new Date()
  const [view, setView] = React.useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [day, setDay] = React.useState(today.getDate())
  const [slot, setSlot] = React.useState('')
  const [done, setDone] = React.useState(false)
  const y = view.getFullYear(), m = view.getMonth()
  const isThisMonth = y === today.getFullYear() && m === today.getMonth()
  const first = new Date(y, m, 1).getDay()
  const days = new Date(y, m + 1, 0).getDate()
  // Openings: today and tomorrow only, like the "limited openings" promise.
  const open = d => isThisMonth && d >= today.getDate() && d <= today.getDate() + 1
  const picked = new Date(y, m, day)
  const slots = Array.from({ length: 16 }, (_, i) => { const h = 8 + Math.floor(i / 2); return `${String(h > 12 ? h - 12 : h).padStart(2, '0')}:${i % 2 ? '30' : '00'} ${h >= 12 ? 'PM' : 'AM'}` })
  const label = picked.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  if (done) {
    return (
      <div className="mx-auto max-w-[66rem] rounded-lg border border-slate-200 px-6 py-16 text-center shadow-sm">
        <LuCircleCheck className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-4 text-2xl font-semibold text-slate-800">You're booked</p>
        <p className="mt-2 text-sm text-slate-500">Free in-home estimate · {label} at {slot}</p>
        <p className="mt-1 text-xs text-slate-400">A confirmation would go out by text and email. (Demo: nothing was sent.)</p>
        <button type="button" onClick={() => { setDone(false); setSlot('') }} className="mt-6 text-sm font-semibold" style={{ color: '#155eef' }}>Pick another time</button>
      </div>
    )
  }
  return (
    <div className="mx-auto grid max-w-[66rem] overflow-hidden rounded-lg border border-slate-200 text-left shadow-sm md:grid-cols-[22rem_1fr]">
      <div className="border-b border-slate-200 p-5 md:border-b-0 md:border-r md:pt-14">
        <p className="text-sm text-slate-500">Appointment</p>
        <p className="mt-3 text-[22px] leading-snug text-slate-800">Free In-Home Window Estimate</p>
        <p className="mt-4 flex items-center gap-2 text-[13px] text-slate-500"><LuClock className="h-4 w-4" />1 hr 30 min</p>
        <p className="mt-3 flex items-center gap-2 text-[13px] text-slate-500"><LuCalendar className="h-4 w-4" />{label}</p>
        <p className="mt-6 text-[13px] leading-6 text-slate-500">Free in-home window estimate, about 60 to 90 minutes. A specialist will measure, show you options, and give you exact pricing. Please have all decision makers present.</p>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-[17px] text-slate-800">{slot ? 'Confirm your time' : 'Select Date & Time'}</p>
        {slot ? (
          <form onSubmit={e => { e.preventDefault(); setDone(true) }} className="mt-5 grid max-w-md gap-3">
            <p className="rounded border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-slate-700">{label} · {slot}</p>
            <input required placeholder="Full name*" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#155eef]" />
            <input required type="tel" placeholder="Phone*" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#155eef]" />
            <div className="flex gap-3"><button type="button" onClick={() => setSlot('')} className="rounded border border-slate-300 px-4 py-2.5 text-sm text-slate-600">Back</button><button className="flex-1 rounded py-2.5 text-sm font-semibold text-white" style={{ background: '#155eef' }}>Schedule Meeting</button></div>
            <DemoNote />
          </form>
        ) : (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_15rem]">
            <div>
              <div className="flex items-center justify-center gap-10 text-[15px] text-slate-700">
                <button type="button" aria-label="Previous month" disabled={isThisMonth} onClick={() => setView(new Date(y, m - 1, 1))} className="flex h-10 w-10 items-center justify-center rounded-full disabled:opacity-40"><LuChevronLeft className="h-5 w-5" /></button>
                <span className="w-36 text-center">{MONTHS[m]} {y}</span>
                <button type="button" aria-label="Next month" onClick={() => setView(new Date(y, m + 1, 1))} className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#155eef]"><LuChevronRight className="h-5 w-5" /></button>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-y-2 text-center text-[13px]">
                {DOW.map(d => <span key={d} className="pb-2 text-slate-700">{d}</span>)}
                {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
                {Array.from({ length: days }, (_, i) => i + 1).map(d => {
                  const ok = open(d)
                  const on = ok && d === day
                  return (
                    <span key={d} className="flex justify-center">
                      <button type="button" disabled={!ok} onClick={() => setDay(d)} className={`h-11 w-11 rounded-full text-[15px] ${on ? 'bg-[#155eef] font-semibold text-white' : ok ? 'bg-blue-50 text-[#155eef] hover:bg-blue-100' : 'text-slate-400'}`}>{d}</button>
                    </span>
                  )
                })}
              </div>
              {!isThisMonth && <p className="mt-4 text-center text-xs text-slate-400">No openings this month yet. Go back for today and tomorrow.</p>}
              <p className="mt-6 text-sm text-slate-700">Time zone</p>
              <p className="mt-3 flex items-center gap-2 px-4 text-[13px] text-slate-600"><LuGlobe className="h-4 w-4" />{Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
            </div>
            {isThisMonth && (
              <div className="max-h-[34rem] space-y-4 overflow-y-auto pr-1">
                {slots.map(s => <button key={s} type="button" onClick={() => setSlot(s)} className="w-full rounded border border-[#155eef] py-3.5 text-sm text-[#155eef] transition-colors hover:bg-[#155eef] hover:text-white">{s}</button>)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Book(){
  return (
    <div className="min-h-screen bg-white font-[Inter]">
      <header className="flex justify-center py-3"><Logo /></header>
      <section className="px-4 pb-10 pt-6 text-center">
        <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-[38px]" style={{ color: BLUE }}><span style={{ color: GREEN }}>Last Step:</span> Pick A Time For Your Free Estimate</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] text-slate-700">We have limited openings today and tomorrow. Choose the time that works best and a specialist will come out, measure, and give you exact pricing.</p>
        <div className="mt-16"><Booker /></div>
      </section>
      <Footer />
    </div>
  )
}

export default { main: Main, book: Book }
