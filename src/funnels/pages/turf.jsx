import React from 'react'
import { LuPhone, LuSprout, LuDog, LuFlag, LuGrid3X3, LuTrees, LuShieldCheck, LuBookOpen, LuAward, LuCheck } from 'react-icons/lu'
import { u, Stars, Avatar, Mark, Marquee, Field, DemoNote, DISCLAIMER, jump } from '../kit'

const G = '#16a34a'
const SERVICES = [['Artificial Grass', LuSprout], ['Pet Turf', LuDog], ['Putting Green', LuFlag], ['Pavers', LuGrid3X3], ['Other Landscaping', LuTrees]]
const SIZES = ['Under 500 sq ft', '500 to 1,000 sq ft', '1,000 to 2,500 sq ft', 'Over 2,500 sq ft']
const GOOGLE = [
  ['Andrea M.', 'Oct 16', 'Our turf went in over one day and everything went smoothly. Great quality and great communication.', 'bg-emerald-600'],
  ['Mary D.', 'Oct 10', 'So happy with our new pet turf. The backyard used to be all rocks and now it looks beautiful.', 'bg-rose-600'],
  ['Matt B.', 'Oct 14', 'Spent a lot of time on the first visit helping us plan everything out. Quick, clean install.', 'bg-violet-600'],
  ['Bill B.', 'Oct 9', 'The front yard looks better than it ever has. Great job, fair price, great experience.', 'bg-amber-600'],
  ['Megan R.', 'Sep 30', 'Very easy from quote to finish. The crew cleaned up everything before they left.', 'bg-sky-600'],
]
const YELP = [
  ['Craig M.', 'Apr 25', 'From the sales person to the install crew, they were outstanding. The yard looks amazing.', 'bg-blue-600'],
  ['Chris C.', 'Apr 3', 'Highly recommend. They dug out the backyard and put in pet-friendly turf. Beautiful job.', 'bg-green-600'],
  ['David M.', 'Dec 17', 'The team was a pleasure to work with: professional, efficient and done in a single day.', 'bg-red-600'],
  ['Terrence A.', 'Nov 27', 'Pricing was competitive, the warranty is long and there is not a single visible seam.', 'bg-purple-600'],
]
const PHOTOS = ['1544914379-806667cd9489', '1554456854-55a089fd4cb2', '1621005570368-8c1f58c98ca5', '1783125127243-49158bb610a5', '1759721367037-232697bcd378', '1760530327971-f8523426c60a', '1627307887062-e0a6ad75bdda', '1763718205007-fb085a276026']

function Reviews({ title, score, count, site, items, siteClass }){
  return (
    <section className="py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">{title}</h2>
      <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
        <span className={`text-lg font-extrabold ${siteClass}`}>{site}</span>
        <span className="text-lg font-bold">{score}</span>
        <span className="text-[10px] leading-tight text-slate-500"><Stars size="h-3 w-3" /><br />{count} · Read on {site}</span>
      </div>
      <Marquee seconds={45} className="mt-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        {items.map(([n, d, t, c]) => (
          <figure key={n} className="flex h-52 w-64 shrink-0 flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2"><Avatar name={n} className={c} /><div><p className="text-sm font-bold">{n}</p><p className="text-[11px] text-slate-400">{d}</p></div></div>
            <Stars className={site === 'yelp' ? 'mt-2 text-red-600' : 'mt-2 text-amber-400'} size="h-3.5 w-3.5" />
            <p className="mt-2 flex-1 text-sm text-slate-600">{t}</p>
            <p className="text-[11px] text-slate-400">Posted on <b className={siteClass}>{site}</b></p>
          </figure>
        ))}
      </Marquee>
    </section>
  )
}

function Quiz(){
  const [step, setStep] = React.useState(0)
  const [picked, setPicked] = React.useState([])
  const [size, setSize] = React.useState(null)
  const toggle = s => setPicked(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s])
  const labels = ['Service', 'Size', 'Contact']
  return (
    <div className="mx-auto max-w-[31rem] rounded-xl bg-white p-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,.25)]">
      <h1 className="text-center text-2xl font-bold leading-tight text-slate-900 sm:text-[1.7rem]">Top-Rated <span style={{ color: G }}>Artificial Grass Experts</span> in the Valley</h1>
      <p className="mt-1 text-center text-sm text-slate-500">Get your FREE quote in 30 seconds:</p>
      {step < 3 ? (
        <>
          <div className="mt-6 flex justify-between text-[11px] font-semibold text-slate-500"><span>Step {step + 1} of 3</span><span>{labels[step]}</span></div>
          <div className="mt-1.5 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${((step + 1) / 3) * 100}%`, background: G }} /></div>
        </>
      ) : null}

      {step === 0 && (
        <div className="mt-5">
          <p className="font-bold text-slate-900">What are you interested in?</p>
          <p className="text-xs text-slate-400">Check all that apply</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {SERVICES.map(([s, Icon]) => {
              const on = picked.includes(s)
              return (
                <button key={s} type="button" onClick={() => toggle(s)} className={`relative flex h-28 flex-col items-center justify-center gap-2 rounded-lg border-2 px-1 text-center text-xs font-semibold transition-colors ${on ? 'border-green-600 bg-green-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <span className={`absolute right-1.5 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-sm border ${on ? 'border-green-600 bg-green-600 text-white' : 'border-slate-300'}`}>{on && <LuCheck className="h-3 w-3" />}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700"><Icon className="h-5 w-5" /></span>
                  {s}
                </button>
              )
            })}
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="mt-5">
          <p className="font-bold text-slate-900">About how big is the area?</p>
          <p className="text-xs text-slate-400">A rough guess is fine</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {SIZES.map(s => (
              <button key={s} type="button" onClick={() => { setSize(s); setStep(2) }} className={`rounded-lg border-2 px-3 py-4 text-sm font-semibold ${size === s ? 'border-green-600 bg-green-50' : 'border-slate-200 hover:border-slate-300'}`}>{s}</button>
            ))}
          </div>
        </div>
      )}
      {step === 2 && (
        <form id="turf-contact" onSubmit={e => { e.preventDefault(); setStep(3) }} className="mt-5 grid grid-cols-2 gap-3">
          <Field label="First name" /><Field label="Last name" />
          <Field label="Phone" type="tel" className="col-span-2" />
          <Field label="Email" type="email" /><Field label="ZIP code" />
        </form>
      )}
      {step === 3 && (
        <div className="py-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white" style={{ background: G }}><LuCheck className="h-7 w-7" /></span>
          <p className="mt-4 text-xl font-bold">Your quote request is in</p>
          <p className="mt-1 text-sm text-slate-500">{picked.join(', ') || 'Artificial grass'} · {size}. A designer will call you within 15 minutes.</p>
        </div>
      )}

      {step < 3 && (
        <>
          <button
            type={step === 2 ? 'submit' : 'button'}
            form={step === 2 ? 'turf-contact' : undefined}
            disabled={step === 0 && !picked.length}
            onClick={step === 0 ? () => setStep(1) : undefined}
            className="mt-8 w-full rounded-lg py-3 text-sm font-bold text-white transition-opacity disabled:opacity-40"
            style={{ background: G }}
          >
            {step === 2 ? 'Get My Free Quote' : 'Next'}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1 text-[11px] text-slate-400"><LuShieldCheck className="h-3 w-3" /> Secure form. Licensed &amp; insured.</p>
          {step === 2 && <DemoNote />}
        </>
      )}
    </div>
  )
}

function Badge({ big, small }){
  return (
    <div className="flex h-24 w-20 flex-col items-center justify-center rounded-sm bg-white px-1 text-center font-extrabold leading-none text-black shadow">
      <span className="text-3xl">{big}</span>
      <span className="mt-1 text-[10px] tracking-wide">{small}</span>
    </div>
  )
}

function Main(){
  return (
    <div id="top" className="min-h-screen bg-[#f3f5f4] font-pop text-slate-800">
      <header className="flex items-center justify-between bg-white px-5 py-3 shadow-sm sm:px-10">
        <Mark icon={LuSprout} name="TURF CO." iconClass="bg-green-600 text-white" className="text-sm text-slate-900" />
        <a href="#top" onClick={jump('top')} className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: G }}><LuPhone className="h-4 w-4" /> (555) 010-6228</a>
      </header>
      <section className="px-4 py-8"><Quiz /></section>

      <section className="flex flex-wrap justify-center gap-3 bg-[#111814] px-4 py-6">
        <Badge big="15" small="YEAR WARRANTY" /><Badge big="USA" small="MADE IN THE USA" /><Badge big="Pb" small="LEAD FREE" /><Badge big="✓" small="RoHS COMPLIANT" />
      </section>

      <Reviews title="Perfect 5 Star Rating on Google" score="5.0" count="380+ reviews" site="Google" siteClass="text-blue-600" items={GOOGLE} />
      <Reviews title="Perfect 5 Star Rating on Yelp" score="5.0" count="Verified reviews" site="yelp" siteClass="text-red-600" items={YELP} />

      <section className="px-4 py-10">
        <h2 className="text-center text-2xl font-bold text-slate-900">Why Homeowners Pick Us</h2>
        <div className="mx-auto mt-6 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[[LuBookOpen, 'Open-Book Estimates', 'You see our costs for everything, plus a fair markup. Full transparency.'], [LuShieldCheck, 'No-Seam Guarantee', 'If a seam ever starts to show, we come back and fix it for free.'], [LuAward, '15-Year Labor & Materials Warranty', 'Most installers only cover labor for two years. We cover both.']].map(([Icon, t, d]) => (
            <div key={t} className="rounded-lg border border-slate-200 bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-green-50 text-green-700"><Icon className="h-4 w-4" /></span>
              <p className="mt-3 text-sm font-bold text-slate-900">{t}</p>
              <p className="mt-1 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-12">
        <h2 className="text-center text-2xl font-bold text-slate-900">Recent Installs</h2>
        <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-2 sm:grid-cols-4">
          {PHOTOS.map(p => <img key={p} src={u(p, 500)} alt="" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />)}
        </div>
      </section>

      <section className="px-4 py-10 text-center text-white" style={{ background: G }}>
        <h2 className="text-2xl font-bold">Get Your Free Quote Today</h2>
        <p className="mt-2 text-sm opacity-90">Let's make your yard the best on the block. No pressure, no obligation.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href="#top" onClick={jump('top')} className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold" style={{ color: G }}>Get My Free Quote</a>
          <a href="#top" onClick={jump('top')} className="flex items-center gap-1.5 rounded-lg border-2 border-white px-5 py-2 text-sm font-bold"><LuPhone className="h-4 w-4" /> (555) 010-6228</a>
        </div>
      </section>
      <footer className="bg-[#111814] px-4 py-6 text-center text-[11px] text-white/50">
        © {new Date().getFullYear()} Turf Co. · Licensed &amp; Insured · <span className="text-white/80">Privacy Policy</span>
        <p className="mx-auto mt-2 max-w-2xl">{DISCLAIMER}</p>
      </footer>
    </div>
  )
}

export default { main: Main }
