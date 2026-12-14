import React from 'react'
import { LuHouse, LuPhone, LuCheck, LuFacebook, LuInstagram, LuArrowRight } from 'react-icons/lu'
import { u, Stars, Avatar, Mark, Marquee, Field, DemoNote, RadioList, DISCLAIMER } from '../kit'

const QUESTIONS = [
  ['About how old is your roof?', ['Under 10 years old', '10 to 15 years old', 'More than 15 years old', 'Not sure...']],
  ['What type of roof do you have?', ['Shingle', 'Tile', 'Metal', 'Flat']],
  ['Have you had any storm damage or leaks?', ['Yes, active leak', 'Some damage', 'No damage', 'Not sure']],
  ['Do you own the home?', ['Yes', 'No']],
]

// Shared roofing quiz opt-in: a photo background, one question at a time,
// then contact details. Colours come in as a theme so both roofing funnels
// use it.
export function RoofOptin({ theme, onDone }){
  const [step, setStep] = React.useState(0)
  const [ans, setAns] = React.useState({})
  const total = QUESTIONS.length
  const contact = step === total
  const next = () => (contact ? null : ans[step] && setStep(s => s + 1))
  return (
    <div className="min-h-screen bg-white font-[Inter] text-slate-800">
      <header className={`flex justify-center px-4 py-3 ${theme.header}`}>
        <Mark icon={LuHouse} name={theme.name} sub={theme.sub} iconClass={theme.icon} className="text-lg" />
      </header>
      <div className={`px-4 py-2.5 text-center text-sm font-bold sm:text-lg ${theme.band}`}>Request a free, fast and FAIR roof estimate in 60 seconds or LESS!</div>
      <section className="relative px-4 py-10 sm:py-12">
        <img src={u(theme.photo, 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative mx-auto max-w-2xl rounded-lg bg-white p-6 shadow-2xl sm:p-8">
          <p className="text-center text-xs text-slate-600 sm:text-sm">Answer these easy questions and we will text and email you a free, FAST roof estimate for the best value in your area</p>
          {!contact ? (
            <div className="mt-6 min-h-[9.5rem]">
              <p className="mb-3 text-sm font-bold">Question {step + 1} of {total}: {QUESTIONS[step][0]}</p>
              <RadioList options={QUESTIONS[step][1]} value={ans[step]} dot={theme.dot} onPick={o => { setAns(a => ({ ...a, [step]: o })); setTimeout(() => setStep(s => s + 1), 250) }} />
            </div>
          ) : (
            <form id="roof-contact" onSubmit={e => { e.preventDefault(); onDone() }} className="mt-6 grid min-h-[9.5rem] gap-3 sm:grid-cols-2">
              <p className="text-sm font-bold sm:col-span-2">Last step: where should we send your estimate?</p>
              <Field placeholder="Full name" /><Field placeholder="Phone" type="tel" />
              <Field placeholder="Email" type="email" /><Field placeholder="Property address" />
            </form>
          )}
          <div className="mt-6 flex gap-2">
            {step > 0 && <button type="button" onClick={() => setStep(s => s - 1)} className="rounded-md border border-slate-300 px-4 text-sm font-semibold">Back</button>}
            <button type={contact ? 'submit' : 'button'} form={contact ? 'roof-contact' : undefined} onClick={next}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-3.5 text-sm font-bold text-white ${theme.button}`}>
              {contact ? 'GET MY ESTIMATE' : 'NEXT'} <LuArrowRight className="h-4 w-4" />
            </button>
          </div>
          {contact && <DemoNote />}
        </div>
      </section>
      <footer className="px-4 py-6 text-center text-[11px] text-slate-500">
        <Mark icon={LuHouse} name={theme.name} sub={theme.sub} iconClass={theme.icon} className={`text-sm ${theme.footerMark}`} />
        <p className={`mt-2 font-semibold ${theme.copy}`}>©{new Date().getFullYear()} {theme.name}. All rights reserved.</p>
        <p className="mx-auto mt-2 max-w-3xl">*Offer valid on qualifying roof replacements. Cannot be combined with other offers. Subject to credit approval. Not valid on prior sales. {DISCLAIMER}</p>
        <p className="mt-2 font-semibold text-slate-700">Terms and Conditions | Privacy Policy</p>
      </footer>
    </div>
  )
}

const THEME = {
  name: 'ROOFING CO.', sub: 'Construct', photo: '1635424709845-3a85ad5e1f5e',
  header: 'bg-[#1f5139] text-white', icon: 'bg-white/15 text-white', band: 'bg-[#1e3a8a] text-white',
  button: 'bg-[#1f5139] hover:bg-[#173f2c]', dot: '#1f5139', footerMark: 'text-[#1f5139]', copy: 'text-slate-700',
}

function Main({ go }){
  return <RoofOptin theme={THEME} onDone={() => go('ty')} />
}

const STEPS = [
  ['Answer our call', 'A quick call to confirm a few details about your home and roof. Have these handy to speed things up:', ['Roughly how old your roof is', 'Roof type (metal, tile, or shingle)', 'Any recent letters from your insurance company', 'Your ideal timeline and budget']],
  ['Get your roof inspected', 'We schedule a time to come out, inspect your roof in person, and explain what it needs in plain language. No pressure, no guesswork.'],
  ['Receive an accurate, upfront quote', 'A transparent, fair price based on your actual roof, not a lowball number that grows later. If your home qualifies, the discount is applied right on the quote.'],
  ['Lock in your install date', 'Pick a date that works and our crew handles the rest, from tear-off to cleanup. Built for heat, heavy rain and storm season.'],
]
const REVIEWS = [
  ['Denise E.', 'They offered the best quote we received, but it was their communication and professionalism that really stood out.'],
  ['Kim T.', 'They did a fantastic job on my roof. The crew was respectful and left everything clean.'],
  ['Armani B.', 'They completed my new roof on time, the workmanship was outstanding and the property was spotless.'],
  ['Justin S.', 'They did an amazing job on our reroof. Fairly priced and great to work with.'],
]
const WORK = ['1635424824849-1b09bdcc55b1', '1590365876016-da05ac533e83', '1633759593085-1eaeb724fc88', '1566071634551-224a639a1c7d', '1643225523483-e2c434191bba']

function ThankYou(){
  return (
    <div className="min-h-screen bg-white font-[Inter] text-slate-800">
      <header className="flex items-center justify-between bg-[#1f5139] px-5 py-3 text-white sm:px-16">
        <Mark icon={LuHouse} name="ROOFING CO." sub="Construct" iconClass="bg-white/15" className="text-sm" />
        <span className="rounded-full bg-red-700 px-4 py-1.5 text-xs font-semibold">Call Now (555) 010-4848</span>
      </header>
      <section className="relative px-4 pb-20 pt-10 text-center text-white">
        <img src={u('1590365876016-da05ac533e83', 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0f2a3d]/75" />
        <div className="relative">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-green-500"><LuCheck className="h-6 w-6" /></span>
          <p className="mt-3 text-[10px] font-bold tracking-[0.2em] text-green-300">YOU'RE IN</p>
          <h1 className="mx-auto mt-2 max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">You're one step closer to <span className="text-green-400">50% off installation</span> on your new roof</h1>
          <p className="mx-auto mt-3 max-w-md text-sm opacity-85">Thanks for applying to our roof program. We're reviewing your answers now to confirm your home qualifies.</p>
        </div>
      </section>
      <div className="relative mx-auto -mt-10 flex max-w-md items-center gap-3 rounded-lg border-l-4 border-green-500 bg-white p-4 shadow-xl">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-green-50 text-green-600"><LuPhone className="h-4 w-4" /></span>
        <div><p className="text-sm font-bold">Keep your phone close, we'll be calling you shortly</p><p className="text-xs text-slate-500">Keep your ringer on and pick up so you don't lose your spot.</p></div>
      </div>

      <section className="mx-auto max-w-xl px-4 py-12">
        <h2 className="text-center text-2xl font-bold">Your Next Steps</h2>
        <p className="mt-1 text-center text-sm text-slate-500">Here's exactly what happens from here, so there are no surprises.</p>
        <ol className="mt-6 space-y-3">
          {STEPS.map(([t, d, list], i) => (
            <li key={t} className="flex gap-3 rounded-lg border border-slate-200 p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0f2a3d] text-xs font-bold text-white">{i + 1}</span>
              <div>
                <p className="text-sm font-bold">{t}</p>
                <p className="mt-1 text-xs text-slate-500">{d}</p>
                {list && <ul className="mt-2 space-y-1">{list.map(l => <li key={l} className="flex items-center gap-2 text-xs text-slate-600"><span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-green-500 text-white"><LuCheck className="h-2.5 w-2.5" /></span>{l}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 py-12">
        <h2 className="text-center text-2xl font-bold">What Local Homeowners Are Saying</h2>
        <p className="mt-1 text-center text-sm text-slate-500">Real Google reviews from our customers.</p>
        <p className="mt-2 flex items-center justify-center gap-2 text-sm font-bold">G 4.5 <Stars size="h-3.5 w-3.5" /> <span className="text-xs font-normal text-slate-400">Google rating</span></p>
        <Marquee seconds={40} className="mt-6">
          {REVIEWS.map(([n, t]) => (
            <figure key={n} className="flex h-44 w-64 shrink-0 flex-col rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-600">
              <p className="flex-1">"{t}"</p>
              <figcaption className="flex items-center gap-2 border-t border-slate-100 pt-3"><Avatar name={n} className="h-7 w-7 bg-[#0f2a3d] text-xs" /><span><b className="text-slate-800">{n}</b><br /><span className="text-[10px] text-slate-400">Google review</span></span></figcaption>
            </figure>
          ))}
        </Marquee>
      </section>

      <section className="py-12">
        <h2 className="text-center text-2xl font-bold">See Our Work Before We Talk</h2>
        <p className="mt-1 text-center text-sm text-slate-500">Real roofs installed by our crews.</p>
        <Marquee seconds={35} className="mt-6" reverse>
          {WORK.map(p => <img key={p} src={u(p, 500)} alt="" className="h-36 w-52 shrink-0 rounded-md object-cover" />)}
        </Marquee>
      </section>

      <section className="mx-auto mb-10 max-w-xl rounded-xl bg-[#0f2a3d] px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">Can't wait for our call?</h2>
        <p className="mt-1 text-xs opacity-75">Call us now and we'll get your roof inspection on the calendar.</p>
        <span className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-md bg-green-500 px-10 py-2.5 text-sm font-bold"><LuPhone className="h-4 w-4" /> Call (555) 010-4848</span>
        <div className="mt-3 flex justify-center gap-2 text-[11px]">
          <span className="flex items-center gap-1 rounded-md border border-white/30 px-3 py-1.5"><LuFacebook className="h-3 w-3" /> Visit our Facebook</span>
          <span className="flex items-center gap-1 rounded-md border border-white/30 px-3 py-1.5"><LuInstagram className="h-3 w-3" /> Visit our Instagram</span>
        </div>
      </section>
      <footer className="px-4 pb-8 text-center text-[11px] text-slate-500">
        <Mark icon={LuHouse} name="ROOFING CO." sub="Construct" iconClass="bg-[#1f5139] text-white" className="text-sm text-[#1f5139]" />
        <p className="mt-2 font-semibold text-slate-700">©{new Date().getFullYear()} Roofing Co. All rights reserved.</p>
        <p className="mx-auto mt-2 max-w-3xl">{DISCLAIMER}</p>
      </footer>
    </div>
  )
}

export default { main: Main, ty: ThankYou }
