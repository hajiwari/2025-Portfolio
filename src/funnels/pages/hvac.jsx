import React from 'react'
import { LuSnowflake, LuPhone, LuFacebook, LuInstagram } from 'react-icons/lu'
import { u, Stars, Mark, Calendar, DISCLAIMER } from '../kit'

const TEAL = '#14b8a6'
const NAVY = '#0f3b4c'
const ORANGE = '#f26b21'

const Logo = ({ className = 'text-base' }) => <Mark icon={LuSnowflake} name="AirCo" sub="Heating & Cooling" iconClass="bg-[#f26b21] text-white" className={`${className} text-[#0f3b4c]`} />

function BookBtn({ onClick, children = 'BOOK NOW', className = '' }){
  return (
    <button type="button" onClick={onClick} className={`rounded-md border-2 border-[#3b2a20] px-8 py-2.5 font-mont text-sm font-bold text-white shadow-[0_3px_0_#3b2a20] transition-transform hover:-translate-y-0.5 ${className}`} style={{ background: ORANGE }}>
      {children}
    </button>
  )
}

const PROJECTS = ['1776860150250-757406c52438', '1651474738521-efacfb201039', '1718203862467-c33159fdc504', '1776860154052-d91c90b25c59']
const REVIEWS = [
  ['The consummate professional!', 'I just had my system serviced and was quite pleased. The tech was the consummate professional.', 'David B.'],
  ['Reliable and professional!', 'I have been using them for years. They are reliable, professional, understand my needs and always meet them.', 'LeAnn M.'],
  ['Highly recommend them!', 'They fixed what another company installed incorrectly. Thorough and determined to find the problem.', 'Diane G.'],
]

function Footer(){
  return (
    <footer className="bg-white px-4 py-8 text-center font-pop text-[10px] text-slate-500">
      <Logo className="text-lg" />
      <p className="mt-3">©{new Date().getFullYear()} AirCo Heating &amp; Cooling. All rights reserved. | Privacy Policy</p>
      <p className="mt-1">Cannot be combined with other offers. Subject to credit approval. Not valid on prior sales. Restrictions may apply.</p>
      <p className="mx-auto mt-1 max-w-xl">{DISCLAIMER}</p>
    </footer>
  )
}

function Main({ go }){
  const book = () => go('book')
  return (
    <div className="min-h-screen bg-white font-mont text-slate-800">
      <div className="py-2 text-center text-xs font-bold text-white" style={{ background: TEAL }}>🔥 $79 Heater Tune-Ups + FREE AC Replacement Estimates</div>
      <div className="flex justify-center py-3"><Logo /></div>
      <section className="mx-auto max-w-xl px-4 pb-8 text-center">
        <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl"><span style={{ color: ORANGE }}>Local Homeowners:</span><br /><span style={{ color: NAVY }}>$79 Heater Tune-Up or FREE AC Replacement Estimate</span></h1>
        <p className="mt-2 text-sm">Get the same full tune-up our members get <b className="underline">FOR ONLY $79</b>, plus up to $2,000 toward a new AC if yours is 10+ years old.</p>
        <img src={u('1621905251189-08b45d6a269e', 1000)} alt="" className="mt-4 aspect-[2/1] w-full rounded-lg object-cover" />
        <BookBtn onClick={book} className="-mt-5 relative">BOOK MY APPOINTMENT NOW</BookBtn>
      </section>
      <h2 className="py-2.5 text-center text-lg font-bold text-white" style={{ background: TEAL }}>Check out some of our recent projects!</h2>
      <section className="mx-auto grid max-w-md grid-cols-2 gap-2.5 px-4 py-5">
        {PROJECTS.map(p => <img key={p} src={u(p, 500)} alt="" className="aspect-square w-full rounded-md object-cover" />)}
      </section>
      <div className="pb-4 text-center"><p className="mb-2 text-sm font-bold" style={{ color: NAVY }}>Ready to Upgrade Your AC?</p><BookBtn onClick={book} /></div>
      <section className="px-4 py-6 text-center text-white" style={{ background: TEAL }}>
        <h2 className="text-lg font-bold">Air-conditioning contractor serving the area since 2012</h2>
        <p className="mt-2 text-sm font-semibold">Competitive pricing backed by premium materials.<br />AC completed in as little as 1-day!</p>
        <div className="mt-3 flex items-center justify-center gap-1"><span className="font-extrabold">G</span><Stars className="text-amber-300" size="h-6 w-6" /></div>
        <p className="mt-1 text-sm font-bold">1,920+ 5-Star Google Rating</p>
      </section>
      <section className="bg-slate-100 px-4 py-6">
        <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-3">
          {REVIEWS.map(([t, d, n]) => (
            <figure key={n} className="flex flex-col rounded-md bg-white p-3 font-pop text-[11px] shadow-sm sm:min-h-[13rem]">
              <Stars size="h-3 w-3" /><p className="mt-1 text-xs font-bold">{t}</p><p className="mt-2 flex-1 text-slate-500">{d}</p>
              <figcaption className="mt-3 flex items-center gap-2 font-semibold"><span className="font-extrabold text-blue-500">G</span>{n}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-5 text-center"><p className="mb-2 text-sm font-bold" style={{ color: NAVY }}>Ready to Upgrade Your AC?</p><BookBtn onClick={book} /></div>
      </section>
      <Footer />
    </div>
  )
}

function Book({ go }){
  return (
    <div className="min-h-screen bg-slate-100 font-mont">
      <div className="flex justify-center bg-white py-3"><Logo /></div>
      <section className="px-4 py-10 text-center">
        <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: NAVY }}>Pick a time for your <span style={{ color: ORANGE }}>$79 tune-up</span></h1>
        <p className="mb-8 mt-2 text-sm text-slate-600">Choose a day and time. A technician arrives in the window you book.</p>
        <Calendar title="$79 Heater Tune-Up / AC Estimate" host="AirCo Heating & Cooling" duration="1 hr" via="In-home visit" accent={TEAL} note="Full system check by a certified tech. If your AC is 10+ years old, we'll also price a replacement." onBooked={() => go('ty')} />
      </section>
      <Footer />
    </div>
  )
}

function ThankYou(){
  return (
    <div className="min-h-screen bg-white font-mont text-slate-800">
      <header className="flex items-center justify-between px-5 py-3 sm:px-24"><Logo /><span className="flex items-center gap-1 font-pop text-sm" style={{ color: NAVY }}><LuPhone className="h-3.5 w-3.5" /> (555) 010-6431</span></header>
      <section className="relative px-4 py-5">
        <img src={u('1621905251189-08b45d6a269e', 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl bg-white text-center shadow-xl">
          <p className="pt-4 text-xl font-bold" style={{ color: TEAL }}>You're Booked!</p>
          <p className="text-xl font-bold" style={{ color: NAVY }}>Thanks for Booking With Us!</p>
          <p className="mt-2 px-4 py-2 text-sm font-semibold text-white" style={{ background: NAVY }}><span style={{ color: TEAL }}>**IMPORTANT:</span> Our team will reach out shortly to confirm your appointment details.</p>
          <p className="py-3 text-base underline">Please keep your phone nearby and on loud</p>
        </div>
      </section>
      <section className="mx-auto max-w-lg px-4 py-6">
        <h2 className="mx-auto w-fit px-10 py-1 text-xl font-bold text-white" style={{ background: TEAL }}>Important Next Steps!</h2>
        {[['Watch for Our Confirmation', 'We\'ll reach out to confirm your appointment time and answer any questions you have.', 'Please keep your phone nearby and on loud.'], ['Meet Your Service Expert', 'Your service expert will arrive at your scheduled time and do the full job, never a stripped-down "coupon" visit.'], ['Get Honest, No-Pressure Options', 'You\'ll get clear options, from simple repairs to a new high-efficiency system, plus up to $2,000 for your old AC.']].map(([t, d, b], i) => (
          <div key={t} className="mt-2 bg-white p-3 shadow-md">
            <p className="text-lg font-bold"><span style={{ color: TEAL }}>Step #{i + 1}:</span> {t}</p>
            <p className="mt-1 font-pop text-xs">{d}</p>
            {b && <p className="mt-2 font-pop text-xs font-bold">{b}</p>}
          </div>
        ))}
      </section>
      <section className="bg-slate-100 px-4 py-6 text-center">
        <h2 className="text-xl font-bold" style={{ color: NAVY }}>See Some Of Our Recent Work<br />Before Your Appointment!</h2>
        <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2">{PROJECTS.slice(0, 2).map(p => <img key={p} src={u(p, 500)} alt="" className="aspect-square w-full rounded-md object-cover" />)}</div>
        <div className="mt-3 flex justify-center gap-2 font-pop text-xs text-white">
          <span className="flex items-center gap-2 rounded px-4 py-2" style={{ background: ORANGE }}><LuFacebook className="h-4 w-4" /> VISIT OUR FACEBOOK</span>
          <span className="flex items-center gap-2 rounded px-4 py-2" style={{ background: ORANGE }}><LuInstagram className="h-4 w-4" /> VISIT OUR INSTAGRAM</span>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default { main: Main, book: Book, ty: ThankYou }
