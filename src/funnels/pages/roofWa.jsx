import React from 'react'
import { LuCheck } from 'react-icons/lu'
import { RoofOptin } from './roofFl'

const THEME = {
  name: 'ROOFING SERVICES', sub: 'Residential', photo: '1590365876016-da05ac533e83',
  header: 'bg-white text-[#b91c1c]', icon: 'bg-[#b91c1c] text-white', band: 'bg-[#c0392b] text-white',
  button: 'bg-[#c0392b] hover:bg-[#a93226]', dot: '#c0392b', footerMark: 'text-[#b91c1c]', copy: 'text-[#c0392b]',
}

function Main({ go }){
  return <RoofOptin theme={THEME} onDone={() => go('ty')} />
}

function ThankYou(){
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center font-[Inter]">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c0392b] text-white"><LuCheck className="h-7 w-7" /></span>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">Your estimate is on its way</h1>
      <p className="mt-2 max-w-md text-slate-500">We'll text and email your roof estimate shortly. A specialist will call to answer any questions.</p>
    </div>
  )
}

export default { main: Main, ty: ThankYou }
