import React from 'react'
import { LuSun, LuArrowRight, LuCheck } from 'react-icons/lu'
import { u, Stars, Avatar, Mark, Marquee, Field, Calendar, DemoNote } from '../kit'

const NAVY = '#0b4a86'
const LIME = '#b5d334'
const Q = [
  ['Do you own your home?', ['Yes', 'No']],
  ['What is your average monthly electric bill?', ['Under $100', '$100 to $200', '$200 to $300', 'Over $300']],
  ['How much shade does your roof get?', ['No shade', 'Some shade', 'Heavy shade', 'Not sure']],
]
const REVIEWS = [['Dalton B.', 'They made the process of adding rooftop solar very smooth. The install is very clean and uses quality materials.'], ['P. Go', 'It has been an extremely easy experience. Not a penny out of pocket, all state and local permits handled by them.'], ['Scott M.', 'They walked me through the whole process and answered any questions I had. They took care of all the permitting.'], ['Linda S.', 'So happy to have my new solar installation, it lessens my dependence on the utility. Great job!']]
const PROJECTS = ['1780445392792-556e5609c5ab', '1655300256335-beef51a914fe', '1583345237708-add35a664d77', '1605980413988-9ff24c537935', '1780445392694-c95056ed12e2', '1768839722298-0491a671634d', '1570129477492-45c003edd2be', '1598228723793-52759bba239c', '1486944670663-e0a2ea5018eb']
const Logo = () => <Mark icon={LuSun} name="SOLAR CO." iconClass="bg-[#b5d334] text-[#0b4a86]" className="rounded-md border-2 border-[#0b4a86] px-2 py-1 text-[#0b4a86]" />

function Form({ onDone }){
  const [step, setStep] = React.useState(0)
  const [ans, setAns] = React.useState({})
  const contact = step === Q.length
  return (
    <div className="mx-auto max-w-xl overflow-hidden rounded-xl border-t-4 bg-white text-left text-slate-800 shadow-2xl" style={{ borderColor: LIME }}>
      <p className="border-b border-slate-100 py-3 text-center font-bold" style={{ color: NAVY }}>Get Started Today</p>
      <div className="min-h-[11rem] p-5">
        {!contact ? (
          <>
            <p className="text-sm font-semibold" style={{ color: NAVY }}>{Q[step][0]} <span className="text-red-500">*</span></p>
            <div className={`mt-3 grid gap-2 ${Q[step][1].length === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
              {Q[step][1].map(o => (
                <button key={o} type="button" onClick={() => { setAns(a => ({ ...a, [step]: o })); setTimeout(() => setStep(s => s + 1), 200) }} className={`flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-sm ${ans[step] === o ? 'border-[#0b4a86] bg-blue-50' : 'border-slate-300'}`}>
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-slate-400">{ans[step] === o && <span className="h-2 w-2 rounded-full bg-[#0b4a86]" />}</span>{o}
                </button>
              ))}
            </div>
          </>
        ) : (
          <form id="solar-contact" onSubmit={e => { e.preventDefault(); onDone() }} className="grid gap-3 sm:grid-cols-2">
            <Field label="First name *" /><Field label="Last name *" /><Field label="Phone *" type="tel" /><Field label="Email *" type="email" /><Field label="Street address *" className="sm:col-span-2" />
          </form>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-slate-100">
        {step > 0 ? <button type="button" onClick={() => setStep(s => s - 1)} className="px-4 text-xs font-semibold text-slate-500">← Back</button> : <span />}
        <button type={contact ? 'submit' : 'button'} form={contact ? 'solar-contact' : undefined} onClick={() => !contact && ans[step] && setStep(s => s + 1)} className="flex items-center gap-1 px-5 py-2.5 text-sm font-bold" style={{ background: LIME, color: NAVY }}>
          {contact ? 'See if I qualify' : 'Next'} <LuArrowRight className="h-4 w-4" />
        </button>
      </div>
      {contact && <DemoNote className="pb-3 text-slate-400" />}
    </div>
  )
}

function Main({ go }){
  return (
    <div className="min-h-screen bg-white font-jakarta text-slate-800">
      <header className="flex justify-center py-2.5"><Logo /></header>
      <section className="relative px-4 py-10 text-center text-white">
        <img src={u('1553550319-d8d5393e1c80', 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#123c66]/70" />
        <div className="relative">
          <p className="mx-auto w-fit border-b-2 pb-1 text-[10px] font-bold tracking-widest" style={{ borderColor: LIME }}>YOUR STATE'S TRUSTED FULL-SERVICE SOLAR PROVIDER</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">Homeowners: Get Your Free Solar Assessment &amp; Electricity Cost Comparison</h1>
          <p className="mt-3 text-xs font-semibold">✓ $0-down options &nbsp; ✓ 25-year guarantee &nbsp; ✓ In-house install team</p>
          <div className="mt-8"><Form onDone={() => go('book')} /></div>
        </div>
      </section>
      <section className="bg-[#eef6fd] py-10 text-center">
        <p className="text-[10px] font-bold tracking-widest" style={{ color: NAVY }}>HEAR FROM HOMEOWNERS WHO CHOSE US</p>
        <h2 className="mt-1 text-2xl font-extrabold" style={{ color: NAVY }}>Rated 4.9 on Google</h2>
        <p className="mt-1 flex items-center justify-center gap-2 text-sm"><b className="text-blue-500">Google</b> <b className="text-xl">4.9</b><Stars size="h-3.5 w-3.5" /> <span className="text-xs">364 reviews</span></p>
        <Marquee seconds={40} className="mt-6">
          {REVIEWS.map(([n, t]) => (
            <figure key={n} className="flex h-40 w-64 shrink-0 flex-col rounded-lg bg-white p-4 text-left text-xs shadow-sm">
              <Stars size="h-3 w-3" /><p className="mt-2 flex-1 text-slate-600">"{t}"</p>
              <figcaption className="flex items-center gap-2"><Avatar name={n} className="h-6 w-6 bg-[#0b4a86] text-[10px]" /><span><b>{n}</b><br /><span className="text-[10px] text-slate-400">Google review</span></span></figcaption>
            </figure>
          ))}
        </Marquee>
      </section>
      <section className="px-4 py-10 text-center">
        <p className="text-[10px] font-bold tracking-widest" style={{ color: NAVY }}>WHY US</p>
        <h2 className="mt-1 text-2xl font-extrabold" style={{ color: NAVY }}>Solar made simple for local homes</h2>
        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {[['25-Year', 'Equipment & production guarantee'], ['$0 Down', 'Options for qualifying homeowners'], ['In-House', 'Install team, start to finish'], ['Side-by-Side', 'Your bill vs. a solar proposal']].map(([b, t]) => <div key={b} className="rounded-lg border border-slate-200 border-t-4 p-3" style={{ borderTopColor: LIME }}><p className="font-bold" style={{ color: NAVY }}>{b}</p><p className="text-[10px] text-slate-500">{t}</p></div>)}
        </div>
        <p className="mt-8 text-[10px] font-bold tracking-widest text-slate-400">BRANDS WE INSTALL</p>
        <div className="mx-auto mt-3 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-2 text-base font-extrabold italic text-slate-400">{['HELIOS', 'VOLTCELL', 'GRIDMAX', 'SUNPEAK', 'NORTHPANEL'].map(b => <span key={b}>{b}</span>)}</div>
        <p className="mt-8 text-[10px] font-bold tracking-widest text-slate-400">RECENT PROJECTS</p>
        <div className="mx-auto mt-3 grid max-w-2xl grid-cols-3 gap-2">{PROJECTS.map(p => <img key={p} src={u(p, 400)} alt="" className="aspect-[4/3] w-full rounded-md object-cover" />)}</div>
      </section>
      <section className="px-4 py-10 text-center text-white" style={{ background: NAVY }}>
        <h2 className="text-2xl font-bold">See if your home qualifies</h2>
        <p className="mt-1 text-xs opacity-85">Free personalized assessment for local homeowners. No pressure, no obligation.</p>
        <button type="button" onClick={e => e.currentTarget.ownerDocument.defaultView.scrollTo({ top: 0, behavior: 'smooth' })} className="mt-4 rounded-md px-5 py-2.5 text-xs font-bold" style={{ background: LIME, color: NAVY }}>Get My Free Solar Assessment</button>
        <p className="mt-2 text-xs font-bold">Or call (555) 010-2684</p>
      </section>
      <footer className="py-4 text-center text-[9px] text-slate-400">Eligibility and approval requirements apply. Ongoing payments apply. Savings depend on individual energy usage, utility rates, and financing terms.</footer>
    </div>
  )
}

function Book(){
  return (
    <div className="min-h-screen bg-white font-jakarta">
      <header className="flex justify-center py-2.5"><Logo /></header>
      <section className="px-4 py-6 text-center">
        <p className="text-[11px] font-semibold text-slate-500"><span className="text-green-600">✓ Survey</span> —— <b style={{ color: NAVY }}>2 Book your call</b> —— 3 Done</p>
        <p className="mx-auto mt-3 flex w-fit items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold" style={{ background: LIME, color: NAVY }}><LuCheck className="h-3 w-3" /> Great news, you qualify!</p>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl" style={{ color: NAVY }}>Book Your Free Virtual Solar Assessment</h1>
        <p className="mx-auto mt-2 max-w-md text-xs text-slate-500">Pick a time that works for you. A solar advisor will review your home, your savings and available incentives. No cost, no pressure.</p>
        <p className="mt-2 text-xs font-semibold" style={{ color: NAVY }}>Prefer to talk now? Call (555) 010-2684</p>
        <Calendar className="mt-8 border-t-4" title="Free Virtual Solar Assessment" duration="1 hr" via="Video call" accent="#0069ff" />
      </section>
    </div>
  )
}

export default { main: Main, book: Book }
