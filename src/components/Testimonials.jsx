import React from 'react'
import { motion } from 'framer-motion'
import { LuChevronDown, LuSmilePlus } from 'react-icons/lu'

// Shoutouts from the team Slack, rebuilt as markup (not screenshots). Names
// of people other than the founder are changed, and client businesses are
// left out. Light and dark follow Slack's own two themes.

const ease = [0.22, 1, 0.36, 1]

// Highlights @Jaime the way Slack does.
const Mention = () => <span className="rounded bg-[#fff1c2] px-0.5 font-medium text-[#8a6100] dark:bg-[#47391b] dark:text-[#f2c744]">@Jaime</span>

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
    <div className="w-64 rounded-md border border-black/10 bg-[#f4f4f5] py-4 shadow-sm dark:border-white/10 dark:bg-[#26282c]">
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
    body: <><Mention /> - I just wanted to personally thank you for how well you stepped up while we were gone these past 10 days.<br /><br />You really took ownership and set a great standard with our clients. Making sure they feel taken care of, communicating confidently, and positioning yourself as the expert they can trust goes a long way. Clients feeling like they're in good hands is such an important part of the experience we want to provide.<br /><br />We're helping a lot of businesses and people through the work we do, and I really appreciate the responsibility you took on while we were away. It gave us a lot of confidence knowing things were being handled well.</>,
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

function Post({ p, i }){
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
      className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/10 dark:bg-[#1a1d21]"
    >
      <div className="relative flex justify-center border-b border-black/[0.06] py-2 dark:border-white/[0.08]">
        <span className="flex items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-0.5 text-[11px] font-bold text-[#1d1c1d] dark:border-white/15 dark:bg-[#1a1d21] dark:text-[#d1d2d3]">{p.date} <LuChevronDown className="h-3 w-3" /></span>
      </div>
      <div className="flex gap-3 p-4 text-[14px] leading-relaxed text-[#1d1c1d] dark:text-[#d1d2d3]">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white ${p.color}`}>{p.name[0]}</span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2">
            <b className="font-extrabold text-[#1d1c1d] dark:text-white">{p.name}</b>
            {p.vip && <span className="rounded border border-black/20 px-1 text-[9px] font-bold text-black/60 dark:border-white/30 dark:text-white/60">VIP</span>}
            <span className="text-xs text-[#616061] dark:text-[#ababad]">{p.time}</span>
          </p>
          {p.lead && <p className="font-bold">{p.lead}</p>}
          <blockquote className="mt-1">{p.body}</blockquote>
          {p.file && (
            <div className="mt-2">
              <p className="flex items-center gap-1 text-[12px] text-[#616061] dark:text-[#ababad]">{p.file} <LuChevronDown className="h-3 w-3" /></p>
              <div className="mt-1.5 inline-block rounded-lg border border-black/10 p-2 dark:border-white/10">{p.attach}</div>
            </div>
          )}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {p.reactions.map(([e, n]) => (
              <span key={e} className="flex items-center gap-1 rounded-full border border-[#1d9bd1]/50 bg-[#1d9bd1]/10 px-2 py-0.5 text-xs font-semibold text-[#1264a3] dark:text-[#4fb3e8]">{e} {n}</span>
            ))}
            <span className="flex items-center rounded-full border border-black/10 px-2 py-0.5 text-[#616061] dark:border-white/15 dark:text-[#ababad]"><LuSmilePlus className="h-3.5 w-3.5" /></span>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{p.name}, team Slack, {p.date}</figcaption>
    </motion.figure>
  )
}

export default function Testimonials(){
  return (
    <section id="testimonials" className="relative py-14">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="md:w-1/2 md:pr-14 md:text-right">
          <h2 className="text-2xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream md:text-3xl">TESTIMONIALS</h2>
          <p className="mt-1 text-sm text-text-gray dark:text-text-cream/60">Shoutouts from the team Slack. Some names changed, client names left out.</p>
        </div>
        <div className="mt-8 gap-4 md:columns-2">
          {POSTS.map((p, i) => <Post key={p.date} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
