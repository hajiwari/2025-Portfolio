import React from 'react'
import { LuCircleDashed } from 'react-icons/lu'
import { u, Mark, VideoMock, Marquee, ApplyThenBook, DISCLAIMER, jump } from '../kit'

const SLATE = '#4f6878'
const ORANGE = '#e9a04b'
const PROPS = ['1697807650304-907257330a3e', '1650137938625-11576502aecd', '1601918774946-25832a4be0d6', '1649083048337-4aeb6dda80bb', '1697807646004-31ae73a1a625', '1533779283484-8ad4940aa3a8']
const Logo = ({ className = '' }) => <Mark icon={LuCircleDashed} name="Rental Co." className={`text-xl font-normal text-slate-800 ${className}`} />

function Main(){
  return (
    <div className="min-h-screen bg-white font-mont text-slate-800">
      <header className="flex justify-center py-2"><Logo /></header>
      <section className="px-4 pb-6 pt-6 text-center text-white" style={{ background: SLATE }}>
        <h1 className="mx-auto max-w-2xl text-2xl font-bold leading-snug sm:text-4xl">Enjoy Our Free Training: How We Can Help You Find &amp; Buy A Cash-Flowing, Tax-Saving Short-Term Rental</h1>
        <p className="mx-auto mt-3 max-w-2xl text-xs">Scroll down to apply and speak to an expert on our team. Our team finds, vets, designs and gives you a profitable, tax-advantaged rental completely done for you, even with zero experience.</p>
        <VideoMock look="overlay" className="mx-auto mt-5 max-w-lg rounded-md" left={u('1758611974917-f7f7a58b74b0', 600)} right={u('1560250097-0b93528c311a', 600)} caption={['real estate into monthly income', 'we find and vet the property', 'then design and list it for you']} />
        <a href="#apply" onClick={jump('apply')} className="mx-auto mt-5 block w-fit rounded-md px-8 py-2 text-sm font-bold shadow-[0_0_20px_rgba(233,160,75,.55)]" style={{ background: ORANGE }}>See If I Qualify<span className="block text-[8px] font-normal">CLICK HERE</span></a>
      </section>
      <section className="py-4 text-center">
        <p className="text-sm font-bold" style={{ color: SLATE }}>PROPERTIES RUNNING ON<br />THE <b className="font-extrabold">SYSTEM</b></p>
        <Marquee seconds={30} className="mt-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {PROPS.map(p => <img key={p} src={u(p, 500)} alt="" className="h-28 w-48 shrink-0 rounded object-cover" />)}
        </Marquee>
      </section>
      <section id="apply" className="bg-[#f5f3ee] px-4 py-8 text-center">
        <h2 className="mb-6 text-lg font-bold" style={{ color: SLATE }}>ENTER YOUR DETAILS BELOW AND <span className="underline">BOOK A CALL</span>!</h2>
        <ApplyThenBook accent={SLATE} title="Rental Strategy Call" host="Rental Co." note="We look at your goals and budget and show you what a done-for-you rental could look like."
          questions={[['How much could you put toward a down payment?', ['Under $50k', '$50k to $100k', '$100k to $200k', 'Over $200k']], ['What matters most to you?', ['Monthly cash flow', 'Tax savings', 'Long-term appreciation', 'All of the above']]]} />
      </section>
      <section className="px-4 py-8">
        <div className="mx-auto max-w-2xl rounded-md p-5 text-center text-white" style={{ background: SLATE }}>
          <p className="text-sm">WHY NOW BEATS JANUARY</p>
          <h2 className="mt-1 text-xl font-bold">THE CALENDAR IS THE DEADLINE - NOT US</h2>
          <p className="mx-auto mt-3 max-w-lg text-xs">Accelerated depreciation lands in the tax year your property is placed in service. Miss December 31 and the same property, same price, same everything delivers its biggest tax benefit a full year later. Work the math backward:</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[['JOIN NOW', 'Onboarding within days'], ['~30-45 DAYS', 'To under contract & closed'], ['WEEKS', 'Furnish, list, go live'], ['DEC 31', 'Placed-in-service cutoff']].map(([b, t]) => (
              <div key={b} className="rounded-md bg-white/20 p-3"><p className="font-bold">{b}</p><p className="mt-1 text-[10px]">{t}</p></div>
            ))}
          </div>
          <p className="mt-4 text-xs">Every week you wait narrows that runway. That's not pressure. It's arithmetic.</p>
        </div>
        <p className="mx-auto mt-2 max-w-lg text-center text-[9px] italic text-slate-500">Tax outcomes depend on your individual circumstances and current law; figures and timing are illustrative, not guaranteed. Confirm your situation with your CPA.</p>
      </section>
      <footer className="border-t-2 border-slate-700 px-4 py-6 text-center text-[10px] text-slate-500">
        <Logo />
        <p className="mx-auto mt-2 max-w-2xl">Copyright {new Date().getFullYear()}, Rental Co. All rights reserved. {DISCLAIMER}</p>
      </footer>
    </div>
  )
}

export default { main: Main }
