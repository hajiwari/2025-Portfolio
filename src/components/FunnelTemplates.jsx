import React from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuHouse, LuSmile, LuAppWindow, LuTent, LuBriefcase, LuPlay, LuCheck, LuShieldCheck, LuStar,
  LuMonitor, LuSmartphone, LuChevronLeft, LuChevronRight, LuChevronDown, LuMaximize2, LuX, LuLock,
  LuRotateCcw, LuClock, LuArrowRight, LuPhone, LuCalendarDays,
} from 'react-icons/lu'

// ---------------------------------------------------------------------------
// Funnel templates, rebuilt from scratch with made-up brands. Each niche is
// only data; the four page templates read from it, so one set of components
// covers every niche. Nothing here posts anywhere: forms stop at a demo
// confirmation.
// ---------------------------------------------------------------------------

const NICHES = [
  {
    id: 'roofing', label: 'Roofing', icon: LuHouse, brand: 'Ridgeline Roofing', domain: 'ridgeline-roofing.com', accent: '#c2410c',
    kicker: 'Free roof estimate',
    headline: 'Find out what a new roof really costs',
    sub: 'Answer four quick questions and get a price range for your home in under a minute.',
    cta: 'Get my estimate',
    questions: [
      ['What kind of property is it?', ['Single-family home', 'Townhouse', 'Commercial building', 'Something else']],
      ['How old is the roof?', ['Under 10 years', '10 to 20 years', 'Over 20 years', 'Not sure']],
      ['What do you need?', ['Full replacement', 'Repair', 'Storm damage', 'Inspection only']],
      ['When do you want to start?', ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just researching']],
    ],
    benefits: [['Licensed and insured', 'Every crew is certified, background-checked and covered.'], ['Written warranty', 'Materials and labour covered in writing for years.'], ['Financing options', 'Spread the cost with monthly plans that fit.']],
    steps: ['Answer a few questions', 'Get your price range', 'Book a free inspection'],
    reviews: [['The estimate matched the final bill. No surprises, done in two days.', 'Homeowner'], ['They handled the insurance paperwork for the storm damage.', 'Homeowner']],
    faq: [['Is the inspection really free?', 'Yes. No cost and no obligation to go ahead.'], ['How long does a replacement take?', 'Most homes are done in one to three days.'], ['Do you work with insurance?', 'We document the damage and work with your adjuster.']],
    offer: ['Full roof inspection with photos', 'Written price range', 'Insurance claim help', 'Workmanship warranty'],
    guarantee: 'If the final price goes over the written quote, the difference is on us.',
    call: 'Free roof inspection',
  },
  {
    id: 'dental', label: 'Dental', icon: LuSmile, brand: 'Brightside Dental', domain: 'brightside-dental.com', accent: '#0f766e',
    kicker: 'Smile makeover consult',
    headline: 'See if you are a candidate for a smile makeover',
    sub: 'Three questions, then a free consult with the doctor to plan your new smile.',
    cta: 'Check my options',
    questions: [
      ['What would you like to change?', ['Colour', 'Shape or gaps', 'Missing teeth', 'Everything']],
      ['Have you had cosmetic work before?', ['Never', 'Whitening only', 'Veneers or crowns', 'Implants']],
      ['When would you like to start?', ['This month', 'In 1 to 3 months', 'Later this year', 'Just exploring']],
    ],
    benefits: [['Digital smile preview', 'See the result on screen before any work begins.'], ['Gentle care', 'Comfort options for nervous patients.'], ['Monthly plans', 'Treatment split into payments you can manage.']],
    steps: ['Tell us your goals', 'Meet the doctor', 'Get your treatment plan'],
    reviews: [['I finally smile in photos again. The whole team was kind.', 'Patient'], ['They showed me the result before we started. That sold me.', 'Patient']],
    faq: [['Does the consult cost anything?', 'No, the first consultation is free.'], ['How long do veneers last?', 'With good care, ten years or more.'], ['Is financing available?', 'Yes, with plans for most budgets.']],
    offer: ['Full smile assessment', 'Digital smile preview', 'Personal treatment plan', 'Payment plan options'],
    guarantee: 'Not happy with your preview? You pay nothing and walk away.',
    call: 'Free smile consultation',
  },
  {
    id: 'windows', label: 'Windows', icon: LuAppWindow, brand: 'Clearview Windows', domain: 'clearview-windows.com', accent: '#1d4ed8',
    kicker: 'Energy-saving windows',
    headline: 'Cut your energy bill with new windows, guaranteed',
    sub: 'Get a free quote for your home and see how much you could save each year.',
    cta: 'Get my free quote',
    questions: [
      ['How many windows need replacing?', ['1 to 3', '4 to 9', '10 or more', 'Not sure yet']],
      ['What bothers you most?', ['Drafts', 'High bills', 'Outside noise', 'How they look']],
      ['Do you own the home?', ['Yes', 'No', 'Buying soon']],
    ],
    benefits: [['Lower bills', 'Double-pane glass that keeps heat where it belongs.'], ['Quieter rooms', 'Noticeably less street noise from day one.'], ['Lifetime warranty', 'Frames and glass covered for as long as you own the home.']],
    steps: ['Pick your windows', 'Free in-home measure', 'Installed in a day'],
    reviews: [['Our winter bill dropped right away and the house is quieter.', 'Homeowner'], ['Installers were clean, quick and on time.', 'Homeowner']],
    faq: [['How long does install take?', 'Most homes are done in a single day.'], ['Is there a warranty?', 'A lifetime warranty on frames and glass.'], ['Can I finance?', 'Yes, with no-interest options available.']],
    offer: ['In-home measure and quote', 'Energy savings estimate', 'Same-day install slot', 'Lifetime warranty'],
    guarantee: 'If your energy bill does not drop in the first year, we refund the difference.',
    call: 'Free in-home quote',
  },
  {
    id: 'events', label: 'Events', icon: LuTent, brand: 'Lantern Events', domain: 'lantern-events.com', accent: '#7c3aed',
    kicker: 'Private events and outings',
    headline: 'Plan a day out your group will talk about for months',
    sub: 'Tell us about your group and get a custom itinerary and price in 24 hours.',
    cta: 'Plan my event',
    questions: [
      ['What are you celebrating?', ['Birthday', 'Team outing', 'Bachelor or bachelorette', 'Something else']],
      ['How big is the group?', ['Under 10', '10 to 25', '25 to 50', '50 or more']],
      ['What is the vibe?', ['Adventure', 'Relaxed', 'Party', 'A bit of everything']],
    ],
    benefits: [['Fully planned', 'Transport, bookings and timing handled for you.'], ['Local hosts', 'A guide who knows every stop on the route.'], ['Flexible dates', 'Weekday or weekend, day or night.']],
    steps: ['Tell us about the group', 'Get your itinerary', 'Show up and enjoy'],
    reviews: [['Best team day we have had. Zero planning on our side.', 'Event organiser'], ['They took care of everything, even the late change.', 'Guest']],
    faq: [['How far ahead should I book?', 'Two to four weeks is ideal for weekends.'], ['Is there a deposit?', 'A small deposit holds the date.'], ['Can we change the plan?', 'Yes, up to 72 hours before.']],
    offer: ['Custom itinerary', 'Transport between stops', 'Dedicated host', 'Photo package'],
    guarantee: 'If the day is not what we promised, your deposit comes back in full.',
    call: 'Event planning call',
  },
  {
    id: 'b2b', label: 'B2B consulting', icon: LuBriefcase, brand: 'Northpeak Advisors', domain: 'northpeak-advisors.com', accent: '#a16207',
    kicker: 'Free strategy training',
    headline: 'Add ten qualified sales calls a month without more ad spend',
    sub: 'Watch the short training, then book a call to map it onto your business.',
    cta: 'Watch the training',
    questions: [
      ['What is your monthly revenue?', ['Under $10k', '$10k to $50k', '$50k to $250k', 'Over $250k']],
      ['How do you get clients today?', ['Referrals', 'Paid ads', 'Outbound', 'Content']],
      ['What is the biggest bottleneck?', ['Lead volume', 'Lead quality', 'Closing', 'Follow-up']],
    ],
    benefits: [['Done-with-you', 'We build the system alongside your team.'], ['Proven playbook', 'The same steps used across dozens of firms.'], ['Clear numbers', 'A dashboard that shows what each lead is worth.']],
    steps: ['Watch the training', 'Book a strategy call', 'Get your growth plan'],
    reviews: [['Calls doubled in the first quarter, same budget.', 'Agency owner'], ['The follow-up system alone paid for it.', 'Firm partner']],
    faq: [['Who is this for?', 'Service firms already doing some sales.'], ['How long until results?', 'Most see movement within 60 days.'], ['Is there a contract?', 'Month to month after the first 90 days.']],
    offer: ['Growth audit', '90-day roadmap', 'Funnel and CRM build', 'Weekly check-ins'],
    guarantee: 'Hit no new booked calls in 90 days and we keep working for free until you do.',
    call: 'Strategy call',
  },
]

const TEMPLATES = [
  { id: 'quiz', label: 'Quiz opt-in', path: 'quiz' },
  { id: 'landing', label: 'Lead landing', path: 'free-quote' },
  { id: 'vsl', label: 'Sales page', path: 'guaranteed' },
  { id: 'booking', label: 'Book a call', path: 'book-a-call' },
]

// ---------------------------------------------------------------------------
// Shared bits inside the template pages. Everything is sized for the page's
// own width; the window scales the whole page down to fit.
// ---------------------------------------------------------------------------

function Logo({ n }){
  const Icon = n.icon
  return (
    <span className="flex items-center gap-2 font-bold text-slate-900">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: n.accent }}><Icon className="h-4 w-4" /></span>
      {n.brand}
    </span>
  )
}

function TopBar({ n, mobile, cta, onCta }){
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5">
      <Logo n={n} />
      {!mobile && (
        <button type="button" onClick={onCta} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: n.accent }}>
          <LuPhone className="h-3.5 w-3.5" /> {cta}
        </button>
      )}
    </div>
  )
}

function Button({ n, children, onClick, type = 'button', className = '' }){
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 ${className}`} style={{ background: n.accent, boxShadow: `0 10px 24px -10px ${n.accent}` }}>
      {children}
    </button>
  )
}

function Stars(){
  return <span className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }, (_, i) => <LuStar key={i} className="h-4 w-4 fill-current" />)}</span>
}

function DemoNote(){
  return <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400"><LuLock className="h-3 w-3" /> Demo template, nothing is sent</p>
}

function ContactForm({ n, onDone, button }){
  return (
    <form onSubmit={e => { e.preventDefault(); onDone() }} className="space-y-3">
      {['Full name', 'Email', 'Phone'].map(f => (
        <input key={f} required={f !== 'Phone'} type={f === 'Email' ? 'email' : 'text'} placeholder={f} autoComplete="off" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-slate-400" />
      ))}
      <Button n={n} type="submit" className="w-full">{button} <LuArrowRight className="h-4 w-4" /></Button>
      <DemoNote />
    </form>
  )
}

function Success({ n, title, text, onNext, next }){
  return (
    <div className="py-10 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white" style={{ background: n.accent }}><LuCheck className="h-8 w-8" /></span>
      <h3 className="mt-5 text-2xl font-extrabold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-slate-500">{text}</p>
      {onNext && <Button n={n} onClick={onNext} className="mt-6">{next} <LuArrowRight className="h-4 w-4" /></Button>}
    </div>
  )
}

function Faq({ n }){
  const [open, setOpen] = React.useState(0)
  return (
    <div className="mx-auto max-w-2xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {n.faq.map(([q, a], i) => (
        <div key={q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900">
            {q} <LuChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && <p className="px-5 pb-4 text-slate-500">{a}</p>}
        </div>
      ))}
    </div>
  )
}

function Reviews({ n, mobile }){
  return (
    <div className={`grid gap-4 ${mobile ? '' : 'grid-cols-2'}`}>
      {n.reviews.map(([q, who]) => (
        <figure key={q} className="rounded-2xl border border-slate-200 bg-white p-5">
          <Stars />
          <blockquote className="mt-3 text-slate-700">“{q}”</blockquote>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{who} · sample review</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Footer({ n }){
  return <div className="border-t border-slate-200 bg-white px-6 py-6 text-center text-xs text-slate-400">© {n.brand} · Privacy · Terms</div>
}

// ---------------------------------------------------------------------------
// The four templates
// ---------------------------------------------------------------------------

function QuizPage({ n, mobile, go }){
  const [step, setStep] = React.useState(0)
  const [answers, setAnswers] = React.useState([])
  const total = n.questions.length
  const done = step > total
  const pick = a => { setAnswers(x => { const y = [...x]; y[step] = a; return y }); setStep(s => s + 1) }
  return (
    <div className="min-h-full bg-slate-50">
      <TopBar n={n} mobile={mobile} cta={n.cta} onCta={() => setStep(0)} />
      <div className="px-6 py-12" style={{ background: `linear-gradient(180deg, ${n.accent}14, transparent)` }}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest" style={{ color: n.accent }}>{n.kicker}</p>
          <h1 className={`mt-3 font-extrabold leading-tight text-slate-900 ${mobile ? 'text-3xl' : 'text-5xl'}`}>{n.headline}</h1>
          <p className="mt-4 text-lg text-slate-500">{n.sub}</p>
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          {!done && (
            <>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                <span>{step < total ? `Question ${step + 1} of ${total}` : 'Last step'}</span>
                {step > 0 && <button type="button" onClick={() => setStep(s => s - 1)} className="flex items-center gap-1 hover:text-slate-600"><LuChevronLeft className="h-3.5 w-3.5" /> Back</button>}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${((step + 1) / (total + 1)) * 100}%`, background: n.accent }} />
              </div>
            </>
          )}
          {step < total && (
            <div key={step} className="mt-6">
              <h2 className="text-xl font-bold text-slate-900">{n.questions[step][0]}</h2>
              <div className={`mt-4 grid gap-3 ${mobile ? '' : 'grid-cols-2'}`}>
                {n.questions[step][1].map(a => (
                  <button key={a} type="button" onClick={() => pick(a)} className={`rounded-xl border-2 px-4 py-3.5 text-left font-semibold transition-colors ${answers[step] === a ? 'text-white' : 'border-slate-200 text-slate-700 hover:border-slate-400'}`} style={answers[step] === a ? { background: n.accent, borderColor: n.accent } : undefined}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === total && (
            <div className="mt-6">
              <h2 className="text-xl font-bold text-slate-900">Where should we send your results?</h2>
              <p className="mt-1 mb-4 text-sm text-slate-500">Your answers: {answers.join(' · ')}</p>
              <ContactForm n={n} button="See my results" onDone={() => setStep(total + 1)} />
            </div>
          )}
          {done && <Success n={n} title="You are all set" text="Your answers are in. Pick a time and we will walk you through the numbers." onNext={() => go('booking')} next="Book my call" />}
        </div>

        <div className={`mx-auto mt-10 flex max-w-2xl justify-center gap-6 text-sm font-semibold text-slate-500 ${mobile ? 'flex-col items-center gap-2' : ''}`}>
          {n.benefits.map(([b]) => <span key={b} className="flex items-center gap-1.5"><LuCheck className="h-4 w-4" style={{ color: n.accent }} />{b}</span>)}
        </div>
      </div>
      <Footer n={n} />
    </div>
  )
}

function LandingPage({ n, mobile, go }){
  const [sent, setSent] = React.useState(false)
  return (
    <div className="min-h-full bg-slate-50">
      <TopBar n={n} mobile={mobile} cta={n.cta} onCta={() => go('booking')} />
      <section className={`mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 ${mobile ? '' : 'grid-cols-[1.1fr_0.9fr]'}`}>
        <div>
          <p className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white" style={{ background: n.accent }}>{n.kicker}</p>
          <h1 className={`mt-4 font-extrabold leading-tight text-slate-900 ${mobile ? 'text-3xl' : 'text-5xl'}`}>{n.headline}</h1>
          <p className="mt-4 text-lg text-slate-500">{n.sub}</p>
          <ul className="mt-6 space-y-2.5">
            {n.offer.map(o => <li key={o} className="flex items-center gap-2.5 font-semibold text-slate-700"><span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: n.accent }}><LuCheck className="h-3 w-3" /></span>{o}</li>)}
          </ul>
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-500"><Stars /> Rated 4.9 by local customers</div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          {sent ? <Success n={n} title="Request received" text="We will reach out shortly. Want to skip the wait?" onNext={() => go('booking')} next="Book a time now" /> : (
            <>
              <h2 className="text-xl font-bold text-slate-900">{n.cta}</h2>
              <p className="mb-4 mt-1 text-sm text-slate-500">Takes 30 seconds. No obligation.</p>
              <ContactForm n={n} button={n.cta} onDone={() => setSent(true)} />
            </>
          )}
        </div>
      </section>

      <section className="bg-white px-6 py-14">
        <h2 className="text-center text-3xl font-extrabold text-slate-900">Why homeowners and teams pick {n.brand}</h2>
        <div className={`mx-auto mt-8 grid max-w-6xl gap-5 ${mobile ? '' : 'grid-cols-3'}`}>
          {n.benefits.map(([t, d]) => (
            <div key={t} className="rounded-2xl p-6" style={{ background: `${n.accent}0f` }}>
              <LuShieldCheck className="h-7 w-7" style={{ color: n.accent }} />
              <h3 className="mt-3 text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-1 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="mb-8 text-center text-3xl font-extrabold text-slate-900">How it works</h2>
        <ol className={`grid gap-5 ${mobile ? '' : 'grid-cols-3'}`}>
          {n.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white" style={{ background: n.accent }}>{i + 1}</span>
              <span className="font-semibold text-slate-800">{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-10"><Reviews n={n} mobile={mobile} /></div>
      </section>

      <section className="px-6 pb-14">
        <h2 className="mb-6 text-center text-3xl font-extrabold text-slate-900">Questions</h2>
        <Faq n={n} />
      </section>
      <Footer n={n} />
    </div>
  )
}

function SalesPage({ n, mobile, go }){
  const [playing, setPlaying] = React.useState(false)
  return (
    <div className="min-h-full bg-slate-950 text-white">
      <div className="px-6 py-3 text-center text-sm font-semibold" style={{ background: n.accent }}>Free for a limited number of {n.label.toLowerCase()} clients this month</div>
      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-white/50">{n.brand}</p>
        <h1 className={`mt-3 font-extrabold leading-tight ${mobile ? 'text-3xl' : 'text-5xl'}`}>{n.headline}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">{n.sub}</p>

        <button type="button" onClick={() => setPlaying(p => !p)} className="group relative mt-8 block aspect-video w-full overflow-hidden rounded-2xl ring-1 ring-white/10" style={{ background: `radial-gradient(circle at 30% 20%, ${n.accent}aa, #0f172a 70%)` }}>
          {playing ? (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="flex items-end gap-1">{[10, 22, 14, 28, 18, 24, 12].map((h, i) => <span key={i} className="w-1.5 animate-pulse rounded-full bg-white/80" style={{ height: h, animationDelay: `${i * 90}ms` }} />)}</span>
              <span className="text-sm text-white/70">Video plays here · click to pause</span>
            </span>
          ) : (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-slate-900 shadow-2xl transition-transform group-hover:scale-110"><LuPlay className="ml-1 h-8 w-8 fill-current" /></span>
            </span>
          )}
          <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs">Watch first · 6 min</span>
        </button>

        <Button n={n} onClick={() => go('booking')} className="mt-8 text-lg">Book your {n.call.toLowerCase()} <LuArrowRight className="h-5 w-5" /></Button>
      </section>

      <section className="bg-slate-900 px-6 py-14">
        <div className={`mx-auto grid max-w-5xl gap-8 ${mobile ? '' : 'grid-cols-2'} items-center`}>
          <div>
            <h2 className="text-3xl font-extrabold">Everything you get</h2>
            <ul className="mt-6 space-y-3">
              {n.offer.map(o => <li key={o} className="flex items-center gap-3 text-lg"><LuCheck className="h-5 w-5 shrink-0" style={{ color: n.accent }} />{o}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border-2 border-dashed p-8 text-center" style={{ borderColor: n.accent }}>
            <LuShieldCheck className="mx-auto h-12 w-12" style={{ color: n.accent }} />
            <h3 className="mt-3 text-2xl font-extrabold">Our guarantee</h3>
            <p className="mt-2 text-white/70">{n.guarantee}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="mb-8 text-center text-3xl font-extrabold">What clients say</h2>
        <div className={`grid gap-4 ${mobile ? '' : 'grid-cols-2'}`}>
          {n.reviews.map(([q, who]) => (
            <figure key={q} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <Stars />
              <blockquote className="mt-3 text-white/85">“{q}”</blockquote>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/40">{who} · sample review</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button n={n} onClick={() => go('booking')} className="text-lg">See if you qualify <LuArrowRight className="h-5 w-5" /></Button>
        </div>
      </section>
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/40">© {n.brand} · Privacy · Terms</div>
    </div>
  )
}

const DAY_NAMES = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const TIMES = ['9:00 am', '10:30 am', '1:00 pm', '2:30 pm', '4:00 pm']

function BookingPage({ n, mobile }){
  const today = React.useMemo(() => new Date(), [])
  const [month, setMonth] = React.useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [day, setDay] = React.useState(null)
  const [time, setTime] = React.useState(null)
  const [stage, setStage] = React.useState('pick') // pick | details | done
  const first = month.getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const isOpen = d => {
    const date = new Date(month.getFullYear(), month.getMonth(), d)
    const wd = date.getDay()
    return date >= new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1) && wd !== 0 && wd !== 6
  }
  const label = day && new Date(month.getFullYear(), month.getMonth(), day).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
  const thisMonth = month.getMonth() === today.getMonth() && month.getFullYear() === today.getFullYear()

  return (
    <div className="min-h-full bg-slate-50">
      <TopBar n={n} mobile />
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest" style={{ color: n.accent }}>Last step</p>
          <h1 className={`mt-2 font-extrabold text-slate-900 ${mobile ? 'text-3xl' : 'text-4xl'}`}>Book your {n.call.toLowerCase()}</h1>
          <p className="mt-2 text-slate-500">Pick a time that works. You will get a confirmation and a reminder.</p>
        </div>

        <div className={`mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl ${mobile ? '' : 'grid grid-cols-[0.8fr_1.2fr]'}`}>
          <div className="border-b border-slate-200 p-6 md:border-b-0" style={mobile ? undefined : { borderRight: '1px solid rgb(226 232 240)', borderBottom: 0 }}>
            <Logo n={n} />
            <h2 className="mt-5 text-2xl font-bold text-slate-900">{n.call}</h2>
            <p className="mt-2 flex items-center gap-2 text-slate-500"><LuClock className="h-4 w-4" /> 30 minutes</p>
            <p className="mt-1 flex items-center gap-2 text-slate-500"><LuPhone className="h-4 w-4" /> Phone or video call</p>
            {label && <p className="mt-1 flex items-center gap-2 font-semibold" style={{ color: n.accent }}><LuCalendarDays className="h-4 w-4" /> {label}{time ? `, ${time}` : ''}</p>}
            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              {n.offer.slice(0, 3).map(o => <li key={o} className="flex items-center gap-2"><LuCheck className="h-4 w-4" style={{ color: n.accent }} />{o}</li>)}
            </ul>
          </div>

          <div className="p-6">
            {stage === 'done' && <Success n={n} title="You are booked" text={`${label}, ${time}. A confirmation is on its way (in the real funnel).`} />}
            {stage === 'details' && (
              <div>
                <button type="button" onClick={() => setStage('pick')} className="mb-4 flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800"><LuChevronLeft className="h-4 w-4" /> Change time</button>
                <ContactForm n={n} button="Confirm booking" onDone={() => setStage('done')} />
              </div>
            )}
            {stage === 'pick' && (
              <div className={`grid gap-6 ${mobile ? '' : 'grid-cols-[1fr_9rem]'}`}>
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-slate-900">{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
                    <div className="flex gap-1">
                      <button type="button" disabled={thisMonth} onClick={() => { setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1)); setDay(null); setTime(null) }} aria-label="Previous month" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"><LuChevronLeft className="h-4 w-4" /></button>
                      <button type="button" onClick={() => { setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1)); setDay(null); setTime(null) }} aria-label="Next month" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"><LuChevronRight className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400">
                    {DAY_NAMES.map((d, i) => <span key={i} className="py-1">{d}</span>)}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
                    {Array.from({ length: days }, (_, i) => {
                      const d = i + 1, open = isOpen(d), sel = d === day
                      return (
                        <button key={d} type="button" disabled={!open} onClick={() => { setDay(d); setTime(null) }}
                          className={`aspect-square rounded-full text-sm font-semibold transition-colors ${sel ? 'text-white' : open ? 'text-slate-900 hover:bg-slate-100' : 'text-slate-300'}`}
                          style={sel ? { background: n.accent } : open ? { boxShadow: `inset 0 0 0 1px ${n.accent}40` } : undefined}>
                          {d}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div>
                  <p className="font-bold text-slate-900">{day ? 'Pick a time' : 'Pick a day'}</p>
                  <div className="mt-3 space-y-2">
                    {day ? TIMES.map(t => (
                      <button key={t} type="button" onClick={() => { setTime(t); setStage('details') }} className="w-full rounded-xl border-2 py-2.5 text-sm font-bold transition-colors hover:text-white" style={{ borderColor: n.accent, color: n.accent }}
                        onMouseEnter={e => { e.currentTarget.style.background = n.accent; e.currentTarget.style.color = '#fff' }}
                        onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.color = n.accent }}>
                        {t}
                      </button>
                    )) : <p className="text-sm text-slate-400">Open days are outlined.</p>}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer n={n} />
    </div>
  )
}

const PAGES = { quiz: QuizPage, landing: LandingPage, vsl: SalesPage, booking: BookingPage }

// ---------------------------------------------------------------------------
// The preview window: browser chrome, niche and template pickers, a desktop or
// phone viewport. The page renders at its real width and is zoomed to fit.
// ---------------------------------------------------------------------------

const DESKTOP_W = 1280
const MOBILE_W = 390

function Viewport({ width, height, children, resetKey }){
  const box = React.useRef(null)
  const scroller = React.useRef(null)
  const [avail, setAvail] = React.useState(0)
  React.useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  React.useEffect(() => { scroller.current?.scrollTo({ top: 0 }) }, [resetKey])
  const scale = Math.min(1, avail / width)
  return (
    <div ref={box} className="w-full min-w-0">
      <div ref={scroller} className="mx-auto overflow-y-auto overflow-x-hidden overscroll-contain bg-white [scrollbar-width:thin]" style={{ width: width * scale || '100%', height, visibility: avail ? 'visible' : 'hidden' }}>
        <div className="font-sans antialiased" style={{ width, zoom: scale, minHeight: typeof height === "number" ? height / scale : undefined }}>
          {children}
        </div>
      </div>
    </div>
  )
}

function Studio({ big = false, onExpand, onClose }){
  const [nicheId, setNicheId] = React.useState('roofing')
  const [tplId, setTplId] = React.useState('quiz')
  const [mobile, setMobile] = React.useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  const [run, setRun] = React.useState(0) // bump to reset page state
  const n = NICHES.find(x => x.id === nicheId)
  const tpl = TEMPLATES.find(t => t.id === tplId)
  const Page = PAGES[tplId]
  const go = id => setTplId(id)
  const pageKey = `${nicheId}-${tplId}-${mobile}-${run}`
  const height = big ? 'calc(100vh - 13rem)' : 520

  const chip = (active) => `shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${active ? 'bg-brown-400 text-darker-bg' : 'text-text-brown hover:bg-brown-400/10 dark:text-text-cream/80'}`

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl ring-1 ring-text-brown/15 shadow-xl dark:ring-text-cream/15" onClick={e => e.stopPropagation()}>
      {/* pickers */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-text-brown/10 bg-white/60 px-3 py-2.5 dark:border-text-cream/10 dark:bg-white/[0.03]">
        <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Template">
          {TEMPLATES.map(t => <button key={t.id} type="button" role="tab" aria-selected={t.id === tplId} onClick={() => setTplId(t.id)} className={chip(t.id === tplId)}>{t.label}</button>)}
        </div>
        <span className="hidden h-5 w-px bg-text-brown/15 dark:bg-text-cream/15 sm:block" />
        <div className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Niche">
          {NICHES.map(x => {
            const Icon = x.icon
            return (
              <button key={x.id} type="button" onClick={() => setNicheId(x.id)} aria-pressed={x.id === nicheId} className={`${chip(x.id === nicheId)} flex items-center gap-1.5`}>
                <span className="h-2 w-2 rounded-full" style={{ background: x.accent }} />{x.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* browser chrome */}
      <div className="flex items-center gap-3 bg-[#e9e4dc] px-3 py-2 dark:bg-[#1b1714]">
        <span className="flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</span>
        <button type="button" onClick={() => setRun(r => r + 1)} aria-label="Restart this page" title="Restart" className="text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream"><LuRotateCcw className="h-3.5 w-3.5" /></button>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white/80 px-3 py-1 text-xs text-text-gray dark:bg-white/10 dark:text-text-cream/60">
          <LuLock className="h-3 w-3 shrink-0" /><span className="truncate">{n.domain}/{tpl.path}</span>
        </div>
        <div className="flex rounded-lg bg-white/60 p-0.5 dark:bg-white/10">
          {[[false, LuMonitor, 'Desktop'], [true, LuSmartphone, 'Mobile']].map(([m, Icon, l]) => (
            <button key={l} type="button" onClick={() => setMobile(m)} aria-label={`${l} view`} aria-pressed={mobile === m} title={l} className={`rounded-md p-1.5 ${mobile === m ? 'bg-white text-text-brown shadow dark:bg-text-cream/20 dark:text-text-cream' : 'text-text-brown/50 dark:text-text-cream/50'}`}>
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
        {onExpand && <button type="button" onClick={onExpand} aria-label="Open full screen" title="Full screen" className="hidden text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream sm:block"><LuMaximize2 className="h-4 w-4" /></button>}
        {onClose && <button type="button" onClick={onClose} aria-label="Close" className="text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream"><LuX className="h-4 w-4" /></button>}
      </div>

      {/* viewport */}
      <div className={mobile ? 'bg-[#d9d2c7] py-5 dark:bg-[#120f0d]' : ''}>
        {mobile ? (
          <div className="mx-auto w-[calc(100%-1.5rem)] max-w-[402px] overflow-hidden rounded-[2rem] border-[6px] border-slate-900 shadow-2xl">
            <Viewport width={MOBILE_W} height={typeof height === 'number' ? height - 52 : `calc(${height} - 3.25rem)`} resetKey={pageKey}>
              <Page key={pageKey} n={n} mobile go={go} />
            </Viewport>
          </div>
        ) : (
          <Viewport width={DESKTOP_W} height={height} resetKey={pageKey}>
            <Page key={pageKey} n={n} mobile={false} go={go} />
          </Viewport>
        )}
      </div>
    </div>
  )
}

function StudioModal({ onClose }){
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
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
  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} onClick={onClose}
      className="fixed inset-0 z-[999997] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6">
      <motion.div role="dialog" aria-modal="true" aria-label="Funnel template preview" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
        className="w-full max-w-7xl rounded-2xl surface">
        <Studio big onClose={onClose} />
      </motion.div>
    </motion.div>,
    document.body
  )
}

export default function FunnelTemplates(){
  const [full, setFull] = React.useState(false)
  return (
    <>
      <Studio onExpand={() => setFull(true)} />
      <AnimatePresence>{full && <StudioModal onClose={() => setFull(false)} />}</AnimatePresence>
    </>
  )
}

export const templateCount = TEMPLATES.length
export const nicheCount = NICHES.length
