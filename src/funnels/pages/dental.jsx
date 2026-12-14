import React from 'react'
import { LuPhone, LuCheck, LuChevronDown, LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { u, Stars, VideoMock, Faq, Field, DemoNote, DISCLAIMER, jump } from '../kit'

const GOLD = '#b8965a'
const INK = '#141210'
const CREAM = '#f7f0e6'
const I = ({ children }) => <i className="font-cormorant text-[1.15em] font-medium" style={{ color: GOLD }}>{children}</i>
const Kicker = ({ children, className = '' }) => <p className={`text-[9px] font-semibold tracking-[0.25em] ${className}`} style={{ color: GOLD }}>{children}</p>

function Logo({ light = true }){
  return (
    <span className={`flex items-center gap-2 ${light ? 'text-[#d9c39a]' : ''}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 36V20a14 14 0 0 1 28 0v16" /><path d="M12 36V21a8 8 0 0 1 16 0v15" /><path d="M2 36h36" /></svg>
      <span className="text-[9px] leading-tight tracking-[0.25em]">COSMETIC<br />DENTISTRY</span>
    </span>
  )
}

function GoldBtn({ onClick, href = '#book', children, sub }){
  return (
    <a href={href} onClick={onClick} className="mx-auto block w-fit rounded px-8 py-2.5 text-center text-xs font-semibold text-white shadow-lg" style={{ background: GOLD }}>
      {children}{sub && <span className="block text-[9px] font-normal opacity-85">{sub}</span>}
    </a>
  )
}

const PAINS = ['You cover your mouth when you laugh or smile without showing your teeth', 'You avoid photos, or cringe when you see yourself in them', 'Your teeth are small, spaced, chipped, worn or stained, and whitening doesn\'t fix it', 'You\'ve already tried whitening, bonding or aligners, and something still feels missing', 'You\'d love to change it, but you\'re worried about fake, bulky, overly white teeth']
const OPTIONS = [['1617812191081-2a24e3f30e45', 'No-Prep & Minimal-Prep Veneers', 'Ultra-thin porcelain placed over your natural teeth, often with little or no reshaping.'], ['1662850886700-4ec19bd30d11', 'Porcelain Veneers & Makeovers', 'Change the colour, shape, size and alignment of your smile with a plan built around your face.'], ['1607569708758-0270aa4651bd', 'Bonding & Conservative Options', 'Smaller fixes for chips, gaps and uneven edges when a full makeover isn\'t what you need.'], ['1489278353717-f64c6ee8a4d2', 'Clear Aligners', 'Straighten teeth that are healthy and well-shaped but out of alignment, without wires or brackets.']]
const PROCESS = [['Complimentary Consultation', 'Talk through what you\'d like to change. We look at your teeth and explain which options make sense.'], ['Design Your Smile', 'Digital scans help map out a smile built around your features, with your input on shape, size and colour.'], ['Preview & Give Feedback', 'See a preview of your proposed smile and request changes before committing to the final result.'], ['Your Final Smile', 'Once you love the design, your handcrafted porcelain is placed and your smile is complete.']]
const FEARS = [['"I\'ll end up with fake, bulky teeth."', 'Every case is planned around tooth proportions, shape, shade and your overall facial harmony, so your smile looks like the best version of you.'], ['"They\'ll have to grind my teeth down."', 'Depending on your teeth, no-prep or minimal-prep veneers may be an option. Your consultation will tell you whether you\'re a candidate.'], ['"It\'s going to cost a fortune."', 'The investment depends on the number of teeth and the type of treatment. You\'ll get a clear answer, and financing is available.'], ['"I\'m nervous about the dentist."', 'You\'ll be heard and never rushed. Patients with past dental anxiety say the team took things slow and explained every step.']]
const REVIEWS = [['They are absolutely wonderful here. I have some anxiety from childhood dental trauma, and they made me feel so comfortable.', 'Verified Patient'], ['Such an amazing dental experience from start to finish. Highly recommend!', 'Sarah H.'], ['Pleasant environment, everyone there was nice from the front office to everyone in the back.', 'Andrew L.']]
const FAQ = [['Is the consultation really complimentary?', 'Yes. There is no charge and no obligation to go ahead with treatment.'], ['What determines the investment?', 'The number of teeth, the type of treatment and the materials. You get a clear figure at your consultation.'], ['Is financing available?', 'Yes, with monthly plans for most budgets.'], ['Am I a candidate for no-prep veneers?', 'It depends on your teeth, bite and gum health. We check at the consultation.'], ['Will my teeth look natural?', 'Every smile is designed around your face and previewed before anything is permanent.'], ['How long does a smile transformation take?', 'Most cases take a few weeks from design to final placement.']]

function Footer(){
  return (
    <footer className="flex flex-col items-center gap-3 border-t px-6 py-6 text-[9px] text-white/60 sm:flex-row sm:justify-between" style={{ background: INK, borderColor: GOLD }}>
      <Logo />
      <p className="max-w-lg text-center sm:text-right">©{new Date().getFullYear()} Cosmetic Dentistry. All rights reserved. {DISCLAIMER}</p>
    </footer>
  )
}

function Main({ go }){
  return (
    <div className="min-h-screen font-mont text-slate-800" style={{ background: CREAM }}>
      <header className="flex items-center justify-between px-6 py-4 sm:px-16" style={{ background: INK }}>
        <Logo /><span className="flex items-center gap-1 text-[11px]" style={{ color: GOLD }}><LuPhone className="h-3 w-3" /> (555) 010-4120</span>
      </header>
      <section className="px-4 pb-10 pt-6 text-center text-white" style={{ background: INK }}>
        <Kicker>COSMETIC DENTISTRY · YOUR AREA</Kicker>
        <h1 className="mx-auto mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-[2.3rem]">Unhappy With Your Smile? <I>See What's Possible</I> Before Anything Is Permanent</h1>
        <p className="mx-auto mt-3 max-w-lg text-[11px] text-white/80">Watch our lead dentist explain the smile options available today, from no-prep and minimal-prep veneers to more conservative treatments, and how he designs your new smile <b>with you</b> so it looks natural and fits your face.</p>
        <VideoMock className="mx-auto mt-5 max-w-lg rounded-md ring-1 ring-[#b8965a]" pill="bg-black/70 text-white ring-[#b8965a]" left={u('1662850886700-4ec19bd30d11', 600)} right={u('1758691463582-11aea602cd4a', 600)} caption={['big reputation in town', 'we design it with you', 'nothing is permanent until you approve']} />
        <div className="mt-6"><GoldBtn onClick={jump('book')} sub="Answer a few quick questions · No obligation">Book My Complimentary Smile Consultation</GoldBtn></div>
        <p className="mt-4 text-[10px] text-white/70"><span style={{ color: GOLD }}>★★★★★</span> 400+ Five-Star Reviews &nbsp; ✓ Preview Your Smile First &nbsp; ✓ Financing Available</p>
      </section>

      <section className="px-4 py-10 text-center">
        <Kicker>SOUND FAMILIAR?</Kicker>
        <h2 className="mt-2 text-2xl font-bold">You've Been Living With a Smile You Don't Love</h2>
        <p className="mx-auto mt-2 max-w-md text-[11px] text-slate-500">Many of the people we see have relatively healthy teeth. They just don't love the way their smile looks, and they've felt that way for years.</p>
        <div className="mx-auto mt-6 max-w-lg space-y-2 text-left">{PAINS.map(p => <p key={p} className="border-l-2 bg-white px-4 py-2.5 text-[11px] text-slate-600 shadow-sm" style={{ borderColor: GOLD }}>{p}</p>)}</div>
        <p className="mx-auto mt-5 max-w-md text-xs font-semibold">The good news: there are more options available today than most people realize, and many are more conservative than you'd expect.</p>
      </section>

      <section className="px-4 py-10 text-center text-white" style={{ background: INK }}>
        <Kicker>YOUR OPTIONS</Kicker>
        <h2 className="mx-auto mt-2 max-w-xl text-2xl font-bold">A Smile Makeover Doesn't Have To Mean <I>Shaving Down</I> Your Teeth</h2>
        <p className="mx-auto mt-2 max-w-lg text-[11px] text-white/70">You don't need to know whether you need veneers, bonding or something else before you come in. We recommend what fits your teeth, your goals and your face.</p>
        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {OPTIONS.map(([img, t, d]) => (
            <div key={t} className="overflow-hidden rounded-sm border border-white/10 bg-[#1d1a17]">
              <img src={u(img, 400)} alt="" className="aspect-[4/3] w-full object-cover" />
              <div className="p-3"><p className="text-[11px] font-semibold" style={{ color: GOLD }}>{t}</p><p className="mt-1 text-[10px] text-white/65">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-10 text-center">
        <Kicker>THE PROCESS</Kicker>
        <h2 className="mt-2 text-2xl font-bold">Your New Smile Is Designed <I>With You</I></h2>
        <p className="mx-auto mt-2 max-w-md text-[11px] text-slate-500">You're not just told what your teeth should look like. You help shape the result and see it before anything is permanent.</p>
        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {PROCESS.map(([t, d], i) => (
            <div key={t} className="border-t-2 bg-white p-4 shadow-sm" style={{ borderColor: GOLD }}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">{i + 1}</span>
              <p className="mt-3 text-[11px] font-semibold">{t}</p><p className="mt-1 text-[10px] text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6"><GoldBtn onClick={jump('book')}>Book My Complimentary Smile Consultation</GoldBtn></div>
      </section>

      <section className="bg-white px-4 py-10 text-center">
        <Kicker>WHAT'S HOLDING YOU BACK?</Kicker>
        <h2 className="mt-2 text-2xl font-bold">The Reasons People Wait 5 or 10 Years</h2>
        <div className="mx-auto mt-6 grid max-w-2xl gap-3 text-left sm:grid-cols-2">{FEARS.map(([q, a]) => <div key={q} className="p-4 shadow-[0_2px_12px_rgba(0,0,0,.06)]"><p className="text-xs" style={{ color: GOLD }}>{q}</p><p className="mt-2 text-[10px] text-slate-500">{a}</p></div>)}</div>
      </section>

      <section className="px-4 py-10 text-white" style={{ background: INK }}>
        <div className="mx-auto grid max-w-3xl items-center gap-6 sm:grid-cols-[0.9fr_1.1fr]">
          <img src={u('1606811841689-23dfddce3e95', 700)} alt="" className="aspect-[5/4] w-full border object-cover" style={{ borderColor: GOLD }} />
          <div>
            <Kicker>WHY CHOOSE US?</Kicker>
            <h2 className="mt-2 text-2xl font-bold">Meet <I>Your Dentist</I>, DDS</h2>
            <p className="mt-3 text-[11px] text-white/75">The founder and lead dentist, focused on natural-looking smile transformations and one-on-one care.</p>
            <ul className="mt-4 space-y-2 text-[11px] text-white/80">
              {[['Smile design specialists', 'trained with the pioneers of modern no-prep veneers'], ['Specialists under one roof', 'from gum health to alignment to complex cases'], ['Design before treatment', 'preview and approve your smile first'], ['400+ five-star reviews', 'from real patients']].map(([b, t]) => <li key={b}><b style={{ color: GOLD }}>{b}</b> – {t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 text-center">
        <Kicker>400+ FIVE-STAR REVIEWS</Kicker>
        <h2 className="mt-2 text-2xl font-bold">What Patients Say</h2>
        <div className="mx-auto mt-6 grid max-w-2xl gap-3 text-left sm:grid-cols-3">{REVIEWS.map(([t, n]) => <figure key={n} className="bg-white p-4 shadow-sm"><Stars className="text-[#b8965a]" size="h-3 w-3" /><p className="mt-2 text-[10px] text-slate-600">"{t}"</p><figcaption className="mt-3 text-[10px] font-semibold">{n}</figcaption></figure>)}</div>
      </section>

      <section className="bg-white px-4 py-10">
        <h2 className="text-center text-2xl font-bold">What To Realistically Expect</h2>
        <p className="mb-6 mt-1 text-center text-[11px] text-slate-500">Answers to the questions people ask most before getting started.</p>
        <Faq items={FAQ} className="mx-auto max-w-lg" itemClass="bg-white shadow-[0_1px_8px_rgba(0,0,0,.06)]" />
      </section>

      <section id="book" className="px-4 py-10 text-center text-white" style={{ background: INK }}>
        <Kicker>STEP 1 OF 2</Kicker>
        <h2 className="mt-2 text-2xl font-bold">Book Your <I>Complimentary</I> Smile Consultation</h2>
        <p className="mx-auto mt-2 max-w-md text-[11px] text-white/75">We'll look at your teeth, talk about what you'd like to change, and explain your options, realistic results and investment. No obligation.</p>
        <form onSubmit={e => { e.preventDefault(); go('book') }} className="mx-auto mt-6 grid max-w-lg gap-3 rounded-sm bg-white p-5 text-left text-slate-700 sm:grid-cols-2">
          <Field label="First Name *" /><Field label="Last Name *" />
          <Field label="Phone *" type="tel" placeholder="We will text you options & pricing" className="sm:col-span-2" />
          <Field label="Email *" type="email" className="sm:col-span-2" />
          <label className="block sm:col-span-2"><span className="mb-1 block text-xs font-semibold">Which statement describes you best when it comes to your smile? *</span>
            <span className="relative block"><select className="w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-600"><option>Click to Choose</option><option>I'm ready to change it now</option><option>I'm researching my options</option><option>I've had work done and want it redone</option></select><LuChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4" /></span>
          </label>
          <button type="submit" className="rounded-md py-2.5 text-sm font-semibold text-white sm:col-span-2" style={{ background: GOLD }}>Next Step</button>
          <DemoNote className="text-slate-400 sm:col-span-2" />
        </form>
      </section>
      <Footer />
    </div>
  )
}

// Practice-style week scheduler for step two.
const WEEK_SLOTS = [['9:30 AM', '10:30 AM', '2:00 PM'], ['11:00 AM', '12:30 PM', '1:30 PM'], ['10:30 AM', '12:30 PM'], ['8:00 AM', '9:00 AM', '1:40 PM', '2:30 PM'], ['9:00 AM', '11:00 AM']]
function Scheduler(){
  const [week, setWeek] = React.useState(0)
  const [pick, setPick] = React.useState(null)
  const [done, setDone] = React.useState(false)
  const start = React.useMemo(() => {
    const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); return d
  }, [])
  const days = Array.from({ length: 5 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + week * 7 + i); return d })
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-md border bg-white text-left text-slate-700" style={{ borderColor: GOLD }}>
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold"><span className="h-6 w-6 rounded bg-slate-800" /> Cosmetic Dentistry</span><LuX className="h-4 w-4 text-slate-400" />
      </div>
      {done ? (
        <div className="py-14 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-white" style={{ background: GOLD }}><LuCheck className="h-6 w-6" /></span>
          <p className="mt-3 text-lg font-bold">Appointment requested</p>
          <p className="text-sm text-slate-500">{pick}. Demo build: nothing was booked.</p>
        </div>
      ) : (
        <div className="p-4">
          <p className="text-xl text-purple-700">Schedule Online</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <label>Reason<select className="mt-1 w-full rounded border border-slate-200 p-2 text-slate-500"><option>Cosmetic Consultation (In Person)</option></select></label>
            <label>Practitioner<select className="mt-1 w-full rounded border border-slate-200 p-2 text-slate-500"><option>Select your provider</option><option>Lead dentist</option></select></label>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2"><button type="button" disabled={!week} onClick={() => setWeek(w => w - 1)} className="disabled:opacity-30"><LuChevronLeft className="h-4 w-4" /></button>{fmt(days[0])} – {fmt(days[4])}<button type="button" onClick={() => setWeek(w => w + 1)}><LuChevronRight className="h-4 w-4" /></button></span>
            <span className="rounded border border-slate-200 px-2 py-1">Day View | Month View</span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2 text-center text-[10px]">
            {days.map((d, i) => (
              <div key={i}>
                <p className="text-slate-400">{d.toLocaleDateString('en-US', { weekday: 'short' })}</p><p className="mb-2 text-base font-semibold">{d.getDate()}</p>
                {WEEK_SLOTS[(i + week) % 5].map(t => {
                  const id = `${fmt(d)}, ${t}`
                  return <button key={t} type="button" onClick={() => setPick(id)} className={`mb-1.5 w-full rounded border py-1.5 ${pick === id ? 'border-purple-600 bg-purple-600 text-white' : 'border-slate-200 hover:border-purple-400'}`}>{t}</button>
                })}
              </div>
            ))}
          </div>
          <button type="button" disabled={!pick} onClick={() => setDone(true)} className="mt-4 w-full rounded py-2.5 text-sm font-semibold text-white disabled:opacity-40" style={{ background: GOLD }}>{pick ? `Confirm ${pick}` : 'Pick a time'}</button>
          <p className="mt-3 bg-purple-50 py-1.5 text-center text-[9px] text-slate-400">Powered by your practice scheduler</p>
        </div>
      )}
    </div>
  )
}

function Book(){
  return (
    <div className="min-h-screen font-mont text-white" style={{ background: INK }}>
      <header className="flex items-center justify-between px-6 py-4 sm:px-16"><Logo /><span className="text-[11px]" style={{ color: GOLD }}>(555) 010-4120</span></header>
      <section className="px-4 py-8 text-center">
        <Kicker>STEP 2 OF 2 · ALMOST DONE!</Kicker>
        <div className="mx-auto mt-2 h-1 max-w-xs rounded-full bg-white/15"><div className="h-full w-[90%] rounded-full" style={{ background: GOLD }} /></div>
        <h1 className="mt-5 text-3xl font-bold">Pick Your <I>Consultation</I> Time</h1>
        <p className="mx-auto mb-6 mt-2 max-w-md text-xs text-white/75">Your info is in! Choose a reason for your visit and a time that works below to lock in your complimentary smile consultation.</p>
        <Scheduler />
        <p className="mt-4 text-xs text-white/70">Prefer to talk to a person? Call us at <b style={{ color: GOLD }}>(555) 010-4120</b></p>
        <div className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">{[['★★★★★', '400+ five-star reviews from real patients'], ['See It First', 'Preview your new smile before treatment begins'], ['No Pressure', 'Clear options and transparent pricing, no obligation']].map(([t, d]) => <div key={t} className="rounded border border-white/10 p-4"><p className="text-xs font-semibold" style={{ color: GOLD }}>{t}</p><p className="mt-1 text-[10px] text-white/60">{d}</p></div>)}</div>
      </section>
      <Footer />
    </div>
  )
}

export default { main: Main, book: Book }
