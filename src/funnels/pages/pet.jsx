import React from 'react'
import { LuChevronLeft, LuChevronRight, LuPlay, LuMapPin, LuSearch, LuEllipsisVertical, LuPresentation } from 'react-icons/lu'
import { u, Calendar, DISCLAIMER } from '../kit'

const NAVY = '#0b1450'
const SLIDES = [
  { kicker: 'For Pet Care Facilities:', title: 'We Guarantee You Rank #1 On Google Maps In 90 Days Or Less Through Our Custom-Built "Pet Care Near Me" System.', sub: 'No ad spend. No fluff. Just results.', foot: 'Briefly click through these slides so you can see how our offer works' },
  { kicker: 'The problem', title: 'Most pet owners pick from the top three results on the map.', sub: 'If you are not in those three, you are invisible to the people searching right now.' },
  { kicker: 'What we do', title: 'We build and optimize your map listing, reviews and local pages around "near me" searches.', sub: 'Daycare, boarding, grooming, vets and training.', icon: LuMapPin },
  { kicker: 'What it costs', title: 'You only keep paying while you hold a top-three spot.', sub: 'Drop out of the top three and the month is on us.', icon: LuSearch },
  { kicker: 'Next step', title: 'Book a short call and we\'ll show you where you rank today.', sub: 'Press "Schedule call here" below.' },
]
const VIDEOS = [['1560250097-0b93528c311a', 'Owner · Boarding'], ['1648474484044-bb82df2f5a1f', 'Owner · Daycare'], ['1630939687530-241d630735df', 'First 30 days', true]]

function Slides(){
  const [i, setI] = React.useState(0)
  const s = SLIDES[i]
  const Icon = s.icon
  return (
    <div className="mx-auto max-w-2xl overflow-hidden shadow-lg">
      <div className="flex aspect-video flex-col items-center justify-center bg-[#1e2a33] px-6 text-center text-white sm:px-10">
        <p className="text-base italic text-white/85 sm:text-2xl">{s.kicker}</p>
        {Icon && <Icon className="mt-3 h-8 w-8 text-sky-300" />}
        <p className="mt-3 text-sm font-bold leading-snug sm:text-xl">{s.title}</p>
        <p className="mt-3 text-sm font-semibold sm:text-xl">{s.sub}</p>
        {s.foot && <p className="mt-4 text-[10px] text-white/80 sm:text-xs">{s.foot}</p>}
      </div>
      <div className="flex items-center gap-2 bg-white px-3 py-1.5 text-xs text-slate-600">
        <button type="button" onClick={() => setI(x => Math.max(0, x - 1))} disabled={!i} aria-label="Previous slide" className="disabled:opacity-30"><LuChevronLeft className="h-4 w-4" /></button>
        <span>{i + 1}</span>
        <button type="button" onClick={() => setI(x => Math.min(SLIDES.length - 1, x + 1))} disabled={i === SLIDES.length - 1} aria-label="Next slide" className="disabled:opacity-30"><LuChevronRight className="h-4 w-4" /></button>
        <LuEllipsisVertical className="h-4 w-4" />
        <span className="ml-auto flex items-center gap-1"><LuPresentation className="h-3.5 w-3.5" /> Slides</span>
      </div>
    </div>
  )
}

function Video({ img, label, banner }){
  const [on, setOn] = React.useState(false)
  return (
    <button type="button" onClick={() => setOn(v => !v)} className="group relative block overflow-hidden">
      <img src={u(img, 500)} alt="" className="aspect-video w-full object-cover" />
      {banner && <span className="absolute inset-x-0 top-0 bg-black/70 py-1 text-[11px] font-extrabold text-white">MY FIRST 30 DAYS</span>}
      <span className="absolute inset-0 flex items-center justify-center bg-black/10">
        {on ? <span className="rounded bg-black/70 px-2 py-1 text-[10px] text-white">Playing · {label}</span> : <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-transform group-hover:scale-110"><LuPlay className="ml-0.5 h-4 w-4 fill-current" /></span>}
      </span>
    </button>
  )
}

const Bar = ({ onClick }) => <button type="button" onClick={onClick} className="mx-auto block w-full max-w-3xl py-2.5 text-xs font-bold text-white" style={{ background: NAVY }}>SCHEDULE CALL HERE</button>
const Header = () => <header className="border-b-2 border-slate-800 py-2 text-center text-[10px] font-bold tracking-[0.2em] text-sky-500">PETGROWTH</header>
const Footer = () => (
  <footer className="border-t-2 border-slate-800 px-4 py-4 text-center text-[9px] text-slate-500">
    <p className="font-bold tracking-[0.2em] text-sky-500">PETGROWTH</p>
    <p className="mx-auto mt-1 max-w-2xl">Copyright {new Date().getFullYear()}. All rights reserved. {DISCLAIMER}</p>
    <p className="mt-1">Terms | Disclaimer | Privacy</p>
  </footer>
)

function Main({ go }){
  return (
    <div className="min-h-screen bg-white font-mont">
      <Header />
      <section className="px-4 py-5 text-center" style={{ color: NAVY }}>
        <p className="text-sm font-bold">Dog Daycare, Boarding, Groomers, Vets &amp; Training Owners:</p>
        <p className="mx-auto mt-1 max-w-2xl text-base sm:text-lg">Click Through The Slides Below To See How You Can Get 100+ New Clients In Less Than 100 Days For Almost Free WITHOUT Traditional Google or Facebook Ads:</p>
      </section>
      <div className="px-4"><Slides /></div>
      <div className="mt-4 px-4"><Bar onClick={() => go('book')} /></div>
      <section className="mx-auto max-w-3xl px-4 py-8 text-center">
        <h2 className="text-xl font-bold sm:text-2xl" style={{ color: NAVY }}>The last 6 years, we've been behind some of the fastest growing companies in the pet industry...</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">{VIDEOS.map(([i, l, b]) => <Video key={i} img={i} label={l} banner={b} />)}</div>
        <h2 className="mt-8 text-xl font-bold sm:text-2xl" style={{ color: NAVY }}>Our Average Client Generates An Extra 100 New Customers In Less Than 100 Days After Installing It...</h2>
      </section>
      <div className="px-4 pb-8"><Bar onClick={() => go('book')} /></div>
      <Footer />
    </div>
  )
}

function Book(){
  return (
    <div className="min-h-screen bg-white font-mont">
      <Header />
      <section className="px-4 py-8 text-center" style={{ color: NAVY }}>
        <h1 className="text-2xl font-bold">Pick a time for your ranking review</h1>
        <p className="mb-6 mt-1 text-sm">We'll pull up your map ranking live on the call.</p>
        <Calendar title="Map Ranking Review" host="PetGrowth" duration="20 min" via="Video call" accent={NAVY} note="See where your facility ranks today and what it takes to reach the top three." />
      </section>
      <Footer />
    </div>
  )
}

export default { main: Main, book: Book }
