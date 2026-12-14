import React from 'react'
import { LuLock, LuCheck } from 'react-icons/lu'
import { u, VideoMock, Marquee, Field, Calendar, DemoNote, DISCLAIMER, jump } from '../kit'

const NAVY = '#0f1c3f'
const BLUE = '#7aa7e0'
const STEPS = [
  ['What\'s your firm\'s', 'primary practice area?', 'We work with one law firm per county.', ['Personal injury', 'Criminal defense / DUI', 'Other practice area']],
  ['How many attorneys', 'are at the firm?', 'This helps us size the campaign.', ['Solo or 2 to 3', '4 to 10', 'More than 10']],
]

// Smooth-ish growth line for the "results" chart.
function Chart(){
  const pts = n => Array.from({ length: 40 }, (_, i) => {
    const x = (i / 39) * 300
    const base = i < 18 ? 8 + Math.sin(i * 1.7 + n) * 4 : 8 + Math.pow((i - 18) / 21, 1.6) * 92 + Math.sin(i * 2.3 + n) * 6
    return `${x.toFixed(1)},${(110 - Math.min(base, 104)).toFixed(1)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 300 120" className="mt-3 w-full">
      {[0, 1, 2, 3].map(i => <line key={i} x1="0" x2="300" y1={110 - i * 33} y2={110 - i * 33} stroke="#e5e7eb" strokeWidth=".6" />)}
      <polyline points={pts(0)} fill="none" stroke="#4285f4" strokeWidth="1.6" />
      <polyline points={pts(2)} fill="none" stroke="#5e35b1" strokeWidth="1.6" />
    </svg>
  )
}

function Qualify(){
  const [step, setStep] = React.useState(0)
  if (step === 3) return <Calendar title="Strategy call" host="Law SEO" duration="30 min" via="Video call" accent={NAVY} note="We check whether your county is still open and walk through the plan." />
  return (
    <div className="mx-auto max-w-md rounded-xl bg-gradient-to-b from-[#16244d] to-[#0b1430] p-6 text-left text-white shadow-2xl">
      <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-white/60"><span>LAW SEO</span><span>Step {step + 1} of 3</span></div>
      <div className="mt-2 h-px w-8 bg-white/60" />
      {step < 2 ? (
        <>
          <p className="mt-5 text-xs text-white/60">{step + 1} →</p>
          <p className="mt-1 font-baskerville text-xl">{STEPS[step][0]} <span style={{ color: BLUE }}>{STEPS[step][1]}</span></p>
          <p className="mt-1 text-xs text-white/50">{STEPS[step][2]}</p>
          <div className="mt-4 space-y-2">
            {STEPS[step][3].map((o, i) => (
              <button key={o} type="button" onClick={() => setStep(s => s + 1)} className="flex w-full items-center gap-3 rounded border border-white/20 bg-white/5 px-3 py-2.5 text-left text-xs hover:border-white/60 hover:bg-white/10">
                <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-white/30 text-[10px]">{'ABC'[i]}</span>{o}
              </button>
            ))}
          </div>
        </>
      ) : (
        <form onSubmit={e => { e.preventDefault(); setStep(3) }} className="mt-5 space-y-3 [&_input]:border-white/20 [&_input]:bg-white/5 [&_input]:text-white">
          <p className="font-baskerville text-xl">Where should we <span style={{ color: BLUE }}>send the results?</span></p>
          <Field placeholder="Full name" /><Field placeholder="Firm email" type="email" /><Field placeholder="County" />
          <button type="submit" className="w-full rounded bg-[#e8a33d] py-2.5 text-xs font-bold tracking-widest text-[#0b1430]">CHECK MY COUNTY →</button>
          <DemoNote className="text-white/40" />
        </form>
      )}
      <p className="mt-5 flex items-center gap-1 text-[10px] text-white/40"><LuLock className="h-3 w-3" /> Your answers are confidential</p>
    </div>
  )
}

function Main(){
  return (
    <div className="min-h-screen bg-white font-[Inter] text-slate-800">
      <header className="bg-[#f6f3ee] py-3 text-center font-baskerville text-xs tracking-[0.3em] text-slate-700">LAW SEO</header>
      <section className="px-4 pb-8 pt-8 text-center text-white" style={{ background: NAVY }}>
        <p className="text-[9px] tracking-[0.25em] text-white/60">✳ A LAW FIRM — NOT AN AGENCY ✳</p>
        <h1 className="mx-auto mt-3 max-w-xl font-baskerville text-3xl leading-snug sm:text-4xl">Enjoy Our Free Training: How We Can Help Your Law Firm <span style={{ color: BLUE }}>Get More Cases From Google &amp; AI Search</span></h1>
        <p className="mx-auto mt-3 max-w-xl text-[11px] italic text-white/80">Watch our team share how our own personal injury firm got burned by SEO agencies, built its own system, and hit 17,400 Google clicks in 65 days. Then scroll down to see if your county is still available.</p>
        <VideoMock className="mx-auto mt-6 max-w-lg rounded-md" left={u('1607569708758-0270aa4651bd', 600)} right={u('1560250097-0b93528c311a', 600)} pill="bg-black/80 text-white" caption={['working personal injury', 'we tested it on our own firm', 'and the clicks kept climbing', 'one firm per county']} />
        <a href="#qualify" onClick={jump('qualify')} className="mx-auto mt-6 block w-fit rounded-sm bg-[#e8a33d] px-8 py-2 text-[11px] font-bold tracking-widest text-[#0b1430]">⊕ CHECK MY COUNTY<span className="block text-[8px] font-normal opacity-80">SEE IF IT'S STILL OPEN</span></a>
      </section>
      <Marquee seconds={30} className="border-y border-slate-900 py-2 font-baskerville text-sm text-slate-800">
        {['One firm per county — when it\'s claimed, it\'s closed', '✳', 'The six-month excuse is over', '✳'].map((t, i) => <span key={i} className="shrink-0 px-6">{t}</span>)}
      </Marquee>

      <section id="qualify" className="px-4 py-8 text-center">
        <h2 className="mb-6 font-baskerville text-xl">Enter Your Details Below and <span className="text-[#3b6fb6]">Book A Call</span>!</h2>
        <Qualify />
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-10">
        <div className="rounded-lg border border-slate-200 text-center shadow-sm">
          <p className="pt-6 text-[9px] tracking-[0.25em] text-slate-400">✳ THE GUARANTEE ✳</p>
          <p className="mt-2 font-baskerville text-4xl sm:text-5xl">30 DAYS. <i className="text-[#3b6fb6]">Every dollar back.</i></p>
          <p className="mx-auto mt-3 max-w-sm px-4 font-baskerville text-xs italic text-slate-500">If one month doesn't convince you, you pay nothing, and there is never a long-term contract. The risk is ours, entirely.</p>
          <div className="mt-6 grid grid-cols-2 border-t border-slate-200 text-[9px] tracking-widest text-slate-500 sm:grid-cols-4">
            {['FROM $7,500 / MO', 'ONE FIRM PER COUNTY', 'RECOMMENDED BY AI MODELS', 'COUNTIES CLOSING NOW'].map(t => <span key={t} className="border-r border-slate-200 px-2 py-3 last:border-r-0">{t}</span>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-10">
        <div className="flex justify-between border-t border-slate-200 pt-3 text-[9px] tracking-widest text-slate-400"><span>THE RECEIPTS</span><i className="font-baskerville tracking-normal">our own firm, first sixty-five days</i></div>
        <h2 className="mt-4 font-baskerville text-3xl">WE RAN IT ON OURSELVES FIRST.</h2>
        <p className="mt-3 max-w-md text-xs text-slate-600">Before offering this to a single firm, we deployed it on our own personal injury practice, in one of the most competitive legal markets in the country. These are the first sixty-five days.</p>
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 shadow-sm">
          <div className="grid grid-cols-3 text-white">
            <div className="bg-[#4285f4] p-3"><p className="text-xs">☑ Total clicks</p><p className="text-3xl">17.4K</p></div>
            <div className="bg-[#5e35b1] p-3"><p className="text-xs">☑ Total impressions</p><p className="text-3xl">3.09M</p></div>
            <div className="bg-white p-3 text-slate-700"><p className="text-xs">☐ Average CTR</p><p className="text-3xl">0.6%</p></div>
          </div>
          <div className="p-4"><div className="flex justify-between text-[10px] text-slate-500"><span>Clicks</span><span>Impressions</span></div><Chart /></div>
        </div>
        <p className="mt-2 font-baskerville text-[11px] italic text-slate-500">Flat, then vertical. This is the curve agencies tell you takes six months.</p>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-10">
        <div className="grid items-center gap-6 rounded-lg bg-slate-100 p-6 sm:grid-cols-2">
          <div>
            <p className="text-[9px] tracking-[0.2em] text-slate-500">GOOGLE SEARCH ACHIEVEMENTS</p>
            <p className="mt-2 font-baskerville text-3xl leading-tight">WATCH THE MILESTONES ARRIVE.</p>
            <p className="mt-2 text-xs text-slate-500">A nine-second record of Google recognizing the climb from 4,000 to 14,000 search clicks in twenty-eight days.</p>
          </div>
          <div className="mx-auto w-48 rounded-[1.6rem] border-[5px] border-slate-900 bg-white p-2 shadow-xl">
            <p className="px-1 text-[9px] font-bold">Achievements</p>
            {['4.5K', '4K', '3.5K', '3K'].map(k => (
              <div key={k} className="mt-1.5 flex items-center gap-2 rounded-md bg-slate-50 p-1.5">
                <span className="flex h-7 w-7 items-center justify-center bg-amber-400 text-[8px] font-bold text-white [clip-path:polygon(25%_0,75%_0,100%_50%,75%_100%,25%_100%,0_50%)]">{k}</span>
                <span className="text-[8px] leading-tight"><LuCheck className="inline h-2.5 w-2.5 text-green-600" /> <b>{k} Google Search clicks</b><br />Your site reached {k} clicks in 28 days</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t-2 border-slate-800">
          {[['KEYWORDS RANKED', '1,791'], ['PAGES IN GOOGLE\'S TOP 10', '1,643'], ['KEYWORDS IN GOOGLE\'S TOP 10', '1,641']].map(([l, v]) => (
            <div key={l} className="flex items-center justify-between border-b border-slate-200 py-3"><span className="text-[9px] tracking-widest text-slate-500">{l}</span><span className="font-baskerville text-3xl">{v}</span></div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="font-baskerville text-xl">Your market, next.</p>
          <p className="mt-1 text-[11px] text-slate-500">We accept one law firm per county. Tell us yours and we'll tell you whether it's still open.</p>
          <a href="#qualify" onClick={jump('qualify')} className="mt-3 inline-block rounded-sm px-5 py-2 text-[10px] font-bold tracking-widest text-white" style={{ background: NAVY }}>CLAIM YOUR COUNTY →</a>
        </div>
      </section>
      <footer className="border-t border-slate-300 px-4 py-6 text-center text-[10px] text-slate-500">
        <p className="font-baskerville text-xs tracking-[0.3em] text-slate-700">LAW SEO</p>
        <p className="mx-auto mt-2 max-w-2xl">Copyright {new Date().getFullYear()}. All rights reserved. Search engine marketing services for licensed law firms. Nothing on this page constitutes legal advice. Past results do not guarantee future outcomes. {DISCLAIMER}</p>
      </footer>
    </div>
  )
}

export default { main: Main }
