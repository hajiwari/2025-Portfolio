import React from 'react'
import { LuTrendingUp } from 'react-icons/lu'
import { u, Stars, Mark, Calendar, DISCLAIMER, jump } from '../kit'

const NAVY = '#1b2b4b'
const GOLD = '#f5a623'
const STORIES = [
  ['"This program completely changed my financial outlook. I was drowning in debt, barely covering interest. Now I\'m saving money each month."', 'Emily R.', 'Healthcare Professional', 'Charlotte, NC', '1662850886700-4ec19bd30d11', '$49,365', '$1,063', '$597', '$16,740'],
  ['"After losing my job, I thought I\'d never climb out of debt. The team found solutions I didn\'t know existed and helped me rebuild."', 'Jason P.', 'Small Business Owner', 'Phoenix, AZ', '1656399910161-8efafd973a29', '$61,432', '$1,107', '$658', '$20,156'],
  ['"As a single mother, every dollar counts. High-interest balances were crushing us. This program gave my family breathing room."', 'Sandra K.', 'Single Mother', 'Denver, CO', '1526080652727-5b77f74eacd2', '$37,501', '$881', '$554', '$14,085'],
]
const Logo = () => <Mark icon={LuTrendingUp} name="Debt Relief" sub="Financial Network" iconClass="bg-white/10 text-white" className="text-white" />

function Main(){
  return (
    <div className="min-h-screen bg-white font-mont text-slate-800">
      <header className="flex justify-center py-3" style={{ background: NAVY }}><Logo /></header>
      <section id="book" className="px-4 pb-14 pt-8 text-center">
        <p className="text-xs font-bold tracking-widest" style={{ color: GOLD }}>YOU QUALIFY!</p>
        <h1 className="mt-1 text-3xl font-bold sm:text-4xl" style={{ color: NAVY }}>Book Your Free Debt Consultation</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">Schedule a free 15-minute phone consultation. Talk with an advisor about your debt and see which solutions fit your situation.</p>
        <Calendar className="mt-10" title="Debt Consultation" host="Financial Network" duration="15 min" via="Phone call" accent="#0069ff"
          logo={<span className="inline-flex items-center gap-2 font-extrabold" style={{ color: NAVY }}><LuTrendingUp className="h-6 w-6 text-blue-500" /> DEBT RELIEF</span>}
          note="We'll briefly discuss our debt solutions and see how we can help. Your advisor will call you at your scheduled time." />
      </section>
      <section className="px-4 py-14 text-center text-white" style={{ background: NAVY }}>
        <p className="text-[10px] font-bold tracking-widest" style={{ color: GOLD }}>SUCCESS STORIES</p>
        <h2 className="mx-auto mt-2 max-w-sm text-3xl font-bold">Real Results from <span style={{ color: GOLD }}>Real People</span></h2>
        <p className="mx-auto mt-3 max-w-md text-sm opacity-75">Join thousands of Americans who have transformed their financial lives with our personalized debt solutions.</p>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 text-left md:grid-cols-3">
          {STORIES.map(([q, n, r, c, img, debt, was, now, saved]) => (
            <figure key={n} className="overflow-hidden rounded-xl bg-white text-slate-800 shadow-xl">
              <div className="p-5">
                <span className="font-serif text-3xl leading-none" style={{ color: GOLD }}>“</span>
                <p className="text-sm text-slate-700">{q}</p>
                <Stars className="mt-3 text-amber-400" size="h-3.5 w-3.5" />
                <figcaption className="mt-3 flex items-center gap-3">
                  <img src={u(img, 120)} alt="" className="h-11 w-11 rounded-full object-cover" />
                  <span className="text-xs"><b className="block text-sm text-slate-900">{n}</b>{r}<br /><span className="text-slate-400">{c}</span></span>
                </figcaption>
              </div>
              <div className="bg-slate-50 p-5 text-xs">
                <p className="font-semibold" style={{ color: GOLD }}>↘ Results Achieved</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <span className="text-slate-500">Total Debt<b className="block text-lg text-slate-900">{debt}</b></span>
                  <span className="text-slate-500">Monthly Payment<b className="block text-lg"><s className="mr-1 text-sm font-normal text-slate-400">{was}</s><span style={{ color: GOLD }}>{now}</span></b></span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3"><span className="text-slate-600">Total Saved</span><b className="text-xl" style={{ color: GOLD }}>{saved}</b></div>
              </div>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <span className="flex items-center gap-3 text-left text-xs">
            <span className="flex -space-x-2">{STORIES.map(s => <img key={s[1]} src={u(s[4], 80)} alt="" className="h-8 w-8 rounded-full border-2 object-cover" style={{ borderColor: NAVY }} />)}</span>
            <span><b className="block text-sm">Join 10,000+ clients</b><span className="opacity-60">who achieved debt freedom</span></span>
          </span>
          <a href="#book" onClick={jump('book')} className="rounded-md px-6 py-3 text-sm font-bold text-slate-900 shadow-lg" style={{ background: GOLD }}>Start Your Journey →</a>
        </div>
      </section>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-[11px] text-white/70" style={{ background: NAVY }}>
        <Logo />
        <p className="mx-auto mt-3 max-w-2xl">Copyright {new Date().getFullYear()}, Debt Relief Financial Network. All rights reserved. {DISCLAIMER}</p>
        <p className="mt-2">Privacy Policy | Terms of Service</p>
      </footer>
    </div>
  )
}

export default { main: Main }
