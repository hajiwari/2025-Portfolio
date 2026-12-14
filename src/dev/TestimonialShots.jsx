import React from 'react'
import { LuChevronDown, LuSmilePlus } from 'react-icons/lu'

// Dev-only page (/?shots=testimonials under `vite dev`): renders each team
// Slack shoutout the way Slack's dark theme draws it, so the screenshots in
// public/testimonials/ can be regenerated. Not part of the production build.

// Highlights @Jaime the way Slack does.
const Mention = () => <span className="rounded bg-[#4a3a15] px-0.5 text-[#f2c744]">@Jaime</span>

function TextBubble(){
  return (
    <div className="w-60 rounded-md border border-black/10 bg-white px-3 pb-4 pt-2 shadow-sm">
      <p className="text-right text-[10px] text-slate-400">Today 8:42 PM</p>
      <p className="mt-1.5 rounded-2xl rounded-bl-md bg-[#e9e9eb] px-3 py-2 text-[12px] leading-snug text-black">Initial feedback is super positive - nothing closed yet, but the quality of the leads is incredible.</p>
    </div>
  )
}

function ViewTab(){
  return (
    <div className="w-64 rounded-md border border-black/10 bg-[#f4f4f5] py-4 shadow-sm">
      <div className="flex items-center gap-1.5 bg-white px-3 py-3 text-[15px] font-bold text-slate-900">Churned Clients [90+ Days] <LuChevronDown className="h-4 w-4" /></div>
    </div>
  )
}

function ThreadSnippet(){
  return (
    <div className="w-[19rem] overflow-hidden rounded-md border border-black/10 bg-white text-[11px] text-slate-800 shadow-sm">
      <p className="mx-auto my-1.5 w-fit rounded-full border border-slate-200 px-2.5 py-0.5 text-[10px] font-semibold">Today</p>
      <div className="flex gap-2 px-3 py-1.5">
        <span className="h-6 w-6 shrink-0 rounded bg-slate-300" />
        <p><b>Marcus</b> <span className="text-[9px] text-slate-400">5:44 AM</span><br /><span className="rounded bg-sky-100 px-0.5 text-sky-700">@Mike</span> - checking in - how you doing so far?</p>
      </div>
      <div className="relative border-t border-red-400 px-3 py-1.5">
        <span className="absolute -top-2 right-2 bg-white px-1 text-[9px] font-semibold text-red-500">New</span>
        <div className="flex gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-rose-400 text-[9px] font-bold text-white">M</span>
          <p className="leading-snug"><b>Mike</b> <span className="text-[9px] text-slate-400">9:59 AM</span><br />things are going well, we are working on the leads, pickup rate has been very good, we have already given 1 estimate to a sales guy, we have another booked saturday, and one more is expecting to book soon. I have worked with her on the scripts you provided and she is using that to contact the leads.</p>
        </div>
      </div>
    </div>
  )
}

const POSTS = [
  {
    date: 'Monday, June 15th', name: 'Austin', time: '8:58 PM', color: 'bg-amber-500',
    lead: '"The quality of leads is incredible"',
    body: <>Big shoutout to <Mention />! Great positive early signs for our plumbing client.</>,
    file: 'Screenshot 2026-06-15 at 8.56.32 PM.png', attach: <TextBubble />,
    reactions: [['🔥', 4], ['🏋️', 2]],
  },
  {
    date: 'Thursday, August 27th', name: 'Austin', time: '3:54 AM', color: 'bg-amber-500',
    body: <><Mention /> - I just wanted to personally thank you for how well you stepped up while we were gone these past 10 days.<br /><br />You really took ownership and set a great standard with our clients. Making sure they feel taken care of, communicating confidently, and positioning yourself as the expert they can trust goes a long way. Clients feeling like they're in good hands is such an important part of the experience we want to provide.<br /><br />We're helping a lot of businesses and people through the work we do, and I really appreciate the responsibility you took on while we were away. It gave us a lot of confidence knowing things were being handled well.<br /><br />I'm officially back now, so let's finish August strong and keep raising the standard. Appreciate you!</>,
    reactions: [['❤️', 1], ['💪', 1]],
  },
  {
    date: 'Wednesday, October 14th', name: 'Austin', time: '4:28 PM', color: 'bg-amber-500', vip: true,
    body: <>Big shoutout to <Mention />! Built a phenomenal way to reactivate old clients!! Going to be a HUGE help for the company. Thank you thank you!!</>,
    file: 'Screenshot 2026-10-14 at 4.26.35 PM.png', attach: <ViewTab />,
    reactions: [['💪', 2], ['🤯', 1]],
  },
  {
    date: 'Thursday, February 19th', name: 'Marcus', time: '10:04 AM', color: 'bg-sky-600', vip: true,
    body: <>First few days turning ads on! "PICKUP RATE HAS BEEN VERY GOOD"<br /><br />Big shoutout to <Mention /> on a successful launch for these guys!!</>,
    file: 'Screenshot 2026-02-19 at 10.03.33 AM.png', attach: <ThreadSnippet />,
    reactions: [['🔥', 4], ['🥂', 1], ['👯', 1]],
  },
  {
    date: 'Wednesday, May 13th', name: 'Nina', time: '4:31 PM', color: 'bg-violet-500', vip: true,
    body: <>I wanted to give <Mention /> a big shoutout for getting a new cleaning client launched so quickly today! Keep up the great work! 💪</>,
    reactions: [['💪', 3], ['🚀', 3], ['❤️', 2]],
  },
]


function Shot({ p, n }){
  return (
    <div data-shot={n} className="w-[640px] bg-[#1a1d21] pb-3 font-[Lato] text-[15px] leading-[1.47] text-[#d1d2d3]">
      <div className="relative flex justify-center py-3">
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/[0.13]" />
        <span className="relative flex items-center gap-1 rounded-full border border-white/[0.13] bg-[#1a1d21] px-4 py-1 text-[13px] font-bold text-[#d1d2d3]">{p.date} <LuChevronDown className="h-3.5 w-3.5" /></span>
      </div>
      <div className="flex gap-2 px-5 pt-1">
        <span className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] text-[15px] font-bold text-white ${p.color}`}>{p.name[0]}</span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5">
            <b className="font-black text-white">{p.name}</b>
            {p.vip && <span className="rounded-[3px] border border-white/40 px-[3px] text-[9px] font-black leading-[13px] text-white/70">VIP</span>}
            <span className="text-[12px] text-[#ababad]">{p.time}</span>
          </p>
          {p.lead && <p className="font-bold text-[#d1d2d3]">{p.lead}</p>}
          <div>{p.body}</div>
          {p.file && (
            <div className="mt-1">
              <p className="flex items-center gap-1 text-[13px] text-[#ababad]">{p.file} <LuChevronDown className="h-3.5 w-3.5" /></p>
              <div className="mt-1 inline-block overflow-hidden rounded-[8px] border border-white/[0.13]">{p.attach}</div>
            </div>
          )}
          <div className="mt-1.5 flex flex-wrap gap-1">
            {p.reactions.map(([e, c]) => <span key={e} className="flex h-6 items-center gap-1 rounded-full border border-[#1d9bd1] bg-[#1d9bd1]/25 px-1.5 text-[12px] font-bold text-[#e8f5fa]">{e} {c}</span>)}
            <span className="flex h-6 items-center rounded-full bg-white/[0.06] px-2 text-[#ababad]"><LuSmilePlus className="h-4 w-4" /></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialShots(){
  React.useEffect(() => {
    const l = document.createElement('link')
    l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap'
    document.head.appendChild(l)
    document.body.style.background = '#111'
  }, [])
  return <div className="flex flex-col items-start gap-6 p-6">{POSTS.map((p, i) => <Shot key={p.date} p={p} n={i + 1} />)}</div>
}
