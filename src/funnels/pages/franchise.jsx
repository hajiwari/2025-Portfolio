import React from 'react'
import { LuChevronLeft, LuChevronRight, LuAward, LuGem } from 'react-icons/lu'
import { u, Mark, VideoMock, ApplyThenBook, DISCLAIMER, jump } from '../kit'

const NAVY = '#1c2a78'
const ORANGE = '#e9a23b'
const CASES = [
  ['OWNER · MULTI-TERRITORY', 'Joe P.', 'From franchise search to multi-territory ownership', 'The business you end up choosing may look very different from the one you imagined when you started searching.'],
  ['ATHLETE · CAREER TRANSITION', 'David B.', 'Building a second career after professional football', 'For accomplished professionals, the question isn\'t what the job was. It\'s what they could own next.'],
  ['FIRST-TIME BUYER · VALIDATION', 'Jennifer R.', 'From franchise skepticism to confidence', 'She had never heard of a franchise consultant and approached the idea with real hesitation. That was the right instinct.'],
  ['EXECUTIVE · EARLY EXIT', 'Marcus L.', 'Leaving corporate on his own terms', 'Twenty years in operations made him a strong owner. The work was finding a model that matched his time and capital.'],
]
const AWARDS = [
  ['ACQUISITION AWARDS', 'Leading Franchise Acquisition and Development Specialist of the Year'],
  ['ADVISORY EXPERTS', 'Franchise Advisory Expert of the Year'],
  ['FRANCHISE NETWORK', 'Top Franchise Broker Award'],
  ['SUCCESS MAGAZINE', 'Top 10 Franchise Consulting Companies to Watch'],
]

const Logo = () => <Mark icon={LuGem} name="franchise co." sub="Business consulting" iconClass="text-[#1c2a78]" className="text-[#1c2a78]" />

function Cases(){
  const ref = React.useRef(null)
  const [pos, setPos] = React.useState(0)
  const move = d => { const el = ref.current; el.scrollBy({ left: d * 300, behavior: 'smooth' }) }
  return (
    <div>
      <div ref={ref} onScroll={e => { const el = e.currentTarget; setPos(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) }} className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CASES.map(([k, n, t, d]) => (
          <article key={n} className="w-64 shrink-0 snap-start border border-slate-200 border-t-[3px] bg-white p-4 text-left" style={{ borderTopColor: ORANGE }}>
            <p className="text-[9px] font-bold tracking-widest" style={{ color: ORANGE }}>{k}</p>
            <p className="mt-2 text-lg font-bold" style={{ color: NAVY }}>{n}</p>
            <p className="text-xs font-semibold" style={{ color: NAVY }}>{t}</p>
            <p className="mt-3 text-xs text-slate-500">{d}</p>
            <p className="mt-4 border-t border-slate-100 pt-3 text-[10px] font-bold tracking-widest" style={{ color: NAVY }}>READ THE STORY →</p>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4">
        <div className="h-0.5 flex-1 bg-slate-200"><div className="h-full w-1/4 transition-all" style={{ background: ORANGE, marginLeft: `${pos * 75}%` }} /></div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous" className="flex h-7 w-7 items-center justify-center border border-slate-300"><LuChevronLeft className="h-4 w-4" /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next" className="flex h-7 w-7 items-center justify-center border border-slate-800"><LuChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  )
}

function Main(){
  return (
    <div className="min-h-screen bg-white font-mont text-slate-800">
      <header className="flex justify-center py-3"><Logo /></header>
      <section className="px-4 pb-6 pt-6 text-center text-white" style={{ background: NAVY }}>
        <h1 className="mx-auto max-w-2xl text-2xl font-bold leading-snug sm:text-4xl">Enjoy Our Free Training: How We Help Successful Professionals Find &amp; Own The Right Franchise</h1>
        <p className="mx-auto mt-3 max-w-2xl text-xs">Scroll down to book your free Business Ownership Strategy Session with an expert on our team. We learn your goals, experience, finances and lifestyle, then help you explore vetted franchise brands that actually fit you. It costs you nothing, because the franchise brands pay us.</p>
        <VideoMock look="overlay" className="mx-auto mt-5 max-w-lg rounded-md" left={u('1713947506048-80f76419b2fe', 600)} right={u('1640531005390-38bd92755d6a', 600)} caption={['earners become business owners', 'it starts with fit, not brands', 'we do the vetting for you']} />
        <a href="#apply" onClick={jump('apply')} className="mx-auto mt-5 block w-fit rounded-sm px-8 py-2 text-sm font-bold shadow-[0_0_20px_rgba(233,162,59,.5)]" style={{ background: ORANGE }}>See If I Qualify<span className="block text-[8px] font-normal">CLICK HERE</span></a>
      </section>
      <section className="bg-[#f6f2ea] px-4 py-5 text-center">
        <p className="text-[9px] font-semibold tracking-widest text-slate-500">DOCUMENTED EXPERIENCE</p>
        <p className="text-lg font-bold" style={{ color: NAVY }}><span style={{ color: ORANGE }}>25 YEARS</span> IN BUSINESS ADVISORY CONSULTING</p>
        <div className="mx-auto mt-3 grid max-w-2xl border text-[9px] font-semibold tracking-wider sm:grid-cols-3" style={{ borderColor: NAVY, color: NAVY }}>
          {['CERTIFIED FRANCHISE CONSULTANT', 'CERTIFIED FRANCHISE BROKER', 'FRANCHISE SALES COMPLIANCE'].map(t => <span key={t} className="border-b px-2 py-2.5 last:border-0 sm:border-b-0 sm:border-r" style={{ borderColor: NAVY }}>{t}</span>)}
        </div>
      </section>
      <section id="apply" className="px-4 py-8 text-center text-white" style={{ background: NAVY }}>
        <h2 className="mb-6 text-lg font-bold">ENTER YOUR DETAILS BELOW AND <span className="underline" style={{ color: ORANGE }}>BOOK A CALL</span></h2>
        <ApplyThenBook accent={NAVY} title="Business Ownership Strategy Session" host="Franchise Co." note="A private session to map your goals, capital and lifestyle against vetted franchise models."
          questions={[['How much liquid capital could you invest?', ['Under $50k', '$50k to $100k', '$100k to $250k', 'Over $250k']], ['When would you like to be in business?', ['Within 3 months', '3 to 6 months', '6 to 12 months', 'Just exploring']]]} />
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10 text-center">
        <p className="text-[9px] font-semibold tracking-widest" style={{ color: ORANGE }}>- A DOCUMENTED TRACK RECORD -</p>
        <h2 className="mt-2 text-2xl font-extrabold" style={{ color: NAVY }}>TRUSTED BY PROFESSIONALS.<br /><span style={{ color: ORANGE }}>RECOGNIZED BY THE INDUSTRY.</span></h2>
        <div className="mt-6 grid text-left text-white sm:grid-cols-3" style={{ background: `linear-gradient(135deg, ${NAVY}, #2c3c9a)` }}>
          {[['#1', 'Performing franchise consultant at a national consulting company, six consecutive years'], ['100s', 'Of executives, physicians, attorneys, engineers and entrepreneurs guided through ownership decisions'], ['20+', 'Years helping professionals make careful, well-informed business ownership decisions']].map(([b, t]) => (
            <div key={b} className="border-white/10 p-4 sm:border-r"><p className="text-2xl font-extrabold" style={{ color: ORANGE }}>{b}</p><p className="mt-1 text-[10px] opacity-80">{t}</p></div>
          ))}
        </div>
        <p className="mt-10 text-[9px] font-semibold tracking-widest" style={{ color: ORANGE }}>- CLIENT DECISIONS -</p>
        <h2 className="mt-2 text-lg font-extrabold" style={{ color: NAVY }}>WHAT DISCIPLINED EVALUATION LOOKS LIKE</h2>
        <p className="mb-5 mt-1 text-xs text-slate-500">Sometimes the right answer is to proceed, sometimes to reconsider, and sometimes to walk away.</p>
        <Cases />
        <p className="mt-12 text-[9px] font-semibold tracking-widest" style={{ color: ORANGE }}>- RECOGNITION &amp; MEMBERSHIP -</p>
        <h2 className="mt-2 text-lg font-extrabold" style={{ color: NAVY }}>A DOCUMENTED RECORD OF LEADERSHIP AND CONTRIBUTION</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
          {AWARDS.map(([k, t], i) => (
            <div key={t} className="border border-slate-200 p-3">
              <div className="flex h-20 items-center justify-center bg-slate-50">
                <span className={`flex h-14 w-14 items-center justify-center rounded-full border-4 ${['border-red-600', 'border-slate-500', 'border-teal-500', 'border-amber-500'][i]}`}><LuAward className="h-6 w-6 text-slate-600" /></span>
              </div>
              <p className="mt-2 text-[8px] font-bold tracking-widest" style={{ color: ORANGE }}>{k} · {2021 + i}</p>
              <p className="mt-1 text-[11px] font-bold" style={{ color: NAVY }}>{t}</p>
              <p className="mt-3 text-[8px] tracking-widest text-slate-400">VERIFIED RECOGNITION</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-[9px]">{['Certified Franchise Consultant', 'Certified Franchise Broker', 'Franchise Sales Compliance'].map(t => <span key={t} className="border border-slate-200 px-2 py-1"><span style={{ color: ORANGE }}>●</span> {t}</span>)}</div>
        <a href="#apply" onClick={jump('apply')} className="mx-auto mt-5 block w-fit px-8 py-2.5 text-[10px] font-bold tracking-widest text-white" style={{ background: NAVY }}>SEE IF I QUALIFY →</a>
      </section>
      <footer className="border-t-2 px-4 py-6 text-center text-[10px] text-slate-500" style={{ borderColor: NAVY }}>
        <Logo />
        <p className="mx-auto mt-2 max-w-2xl">Copyright {new Date().getFullYear()}, Franchise Co. All rights reserved. {DISCLAIMER}</p>
      </footer>
    </div>
  )
}

export default { main: Main }
