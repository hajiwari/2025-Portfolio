import React from 'react'
import { LuHouse, LuArrowRight } from 'react-icons/lu'
import { u, Mark, Field, Calendar, DemoNote, DISCLAIMER } from '../kit'

const BLUE = '#1565c0'
const GREEN = '#2e9e44'
const Q = [
  ['How many windows are you looking to replace?', [['1 - 2', '1509644851169-2acc08aa25b5'], ['3 - 5', '1538903723116-763313165283'], ['6 - 10', '1598228723793-52759bba239c'], ['10+', '1570129477492-45c003edd2be']]],
  ['What matters most in your new windows?', [['Energy savings', '1516455590571-18256e5bb9ff'], ['Less noise', '1761013320045-d29e4f10bcbc'], ['Curb appeal', '1572120360610-d971b9d7767c'], ['All of it', '1514994792087-578fe80d0ff9']]],
]
const Logo = () => <Mark icon={LuHouse} name="Window Co." iconClass="text-[#2e9e44]" className="text-xl text-[#1565c0]" />
const Footer = () => (
  <footer className="px-4 py-6 text-center text-[10px] text-slate-600">
    <Logo />
    <p className="mx-auto mt-2 max-w-xl">Copyright {new Date().getFullYear()}, Window Co. All rights reserved. {DISCLAIMER}</p>
    <p className="mt-3">Terms and Conditions | Privacy Policy</p>
  </footer>
)

function Main({ go }){
  const [step, setStep] = React.useState(0)
  const [ans, setAns] = React.useState({})
  const contact = step === Q.length
  return (
    <div className="min-h-screen bg-white font-mont">
      <header className="flex justify-center py-2"><Logo /></header>
      <section className="relative px-4 pb-10 pt-4">
        <img src={u('1583608205776-bfd35f0d9f83', 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative">
          <h1 className="mx-auto max-w-3xl rounded-lg px-4 py-2 text-center text-lg font-bold text-white sm:text-2xl" style={{ background: BLUE }}>Top-Rated Window replacement experts in your area</h1>
          <div className="mx-auto mt-6 max-w-md rounded-md bg-white p-5 text-center shadow-2xl">
            <p className="text-lg font-extrabold" style={{ color: GREEN }}>GET YOUR FREE ESTIMATE NOW!</p>
            <p className="mt-2 text-sm font-semibold text-slate-500">Question {step + 1} of {Q.length + 1}</p>
            {!contact ? (
              <>
                <p className="text-sm font-semibold text-slate-700">{Q[step][0]}</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {Q[step][1].map(([l, img]) => (
                    <button key={l} type="button" onClick={() => { setAns(a => ({ ...a, [step]: l })); setTimeout(() => setStep(s => s + 1), 200) }} className={`overflow-hidden rounded border-2 transition-transform hover:-translate-y-0.5 ${ans[step] === l ? 'border-[#1565c0]' : 'border-slate-200'}`}>
                      <img src={u(img, 200)} alt="" className="aspect-square w-full object-cover p-1.5" />
                      <span className="block bg-slate-800 py-1 text-[10px] font-bold text-white">{l}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <form id="win-contact" onSubmit={e => { e.preventDefault(); go('book') }} className="mt-2 grid gap-2 text-left">
                <p className="text-center text-sm font-semibold text-slate-700">Where should we send your estimate?</p>
                <Field placeholder="Full name" /><Field placeholder="Phone" type="tel" /><Field placeholder="Email" type="email" /><Field placeholder="ZIP code" />
              </form>
            )}
            <div className="mt-4 flex justify-between">
              {step > 0 ? <button type="button" onClick={() => setStep(s => s - 1)} className="text-xs font-semibold text-slate-500">← Back</button> : <span />}
              <button type={contact ? 'submit' : 'button'} form={contact ? 'win-contact' : undefined} onClick={() => !contact && ans[step] && setStep(s => s + 1)} className="flex items-center gap-1 rounded-sm px-5 py-2 text-sm font-bold text-white" style={{ background: BLUE }}>
                {contact ? 'Get My Estimate' : 'Next'} <LuArrowRight className="h-4 w-4" />
              </button>
            </div>
            {contact && <DemoNote />}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

function Book(){
  return (
    <div className="min-h-screen bg-white font-mont">
      <header className="flex justify-center py-2"><Logo /></header>
      <section className="px-4 py-6 text-center">
        <h1 className="mb-8 text-xl font-bold sm:text-2xl" style={{ color: BLUE }}>Step 2: Book your no-pressure estimate at NO COST to YOU!</h1>
        <Calendar title="No-Pressure Consultation & Estimate" duration="1 hr 30 min" via="In-home visit" accent="#0069ff"
          logo={<Logo />} note="A relaxed, no-pressure on-site consultation. Our expert evaluates your needs so you have the knowledge to make informed, savvy choices for your home." />
      </section>
      <Footer />
    </div>
  )
}

export default { main: Main, book: Book }
