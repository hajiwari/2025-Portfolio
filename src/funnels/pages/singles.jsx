import React from 'react'
import { LuCheck } from 'react-icons/lu'
import { u, Stars, VideoMock, Field, DemoNote } from '../kit'

const OR = '#f26a35'
const BROWN = '#4d3d24'
const CREAM = '#fbf5ea'
const M = ({ children, className = '' }) => <h2 className={`font-marker text-3xl leading-tight sm:text-4xl ${className}`}>{children}</h2>

function Logo({ dark }){
  return <span className={`font-mont text-xl font-extrabold tracking-tight ${dark ? 'text-[#a8471f]' : 'text-white'}`}>Singles<span className="mx-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: OR }}>&amp;</span>Social</span>
}
const Pill = ({ children, onClick, dark }) => <button type="button" onClick={onClick} className={`rounded-full px-5 py-2 font-mont text-[11px] font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 ${dark ? 'bg-black' : ''}`} style={dark ? undefined : { background: OR }}>{children}</button>

const BENEFITS = [
  ['1529156069898-49953e39b3ac', 'City Adventures', ['Disco dance party', 'Rooftop cocktail night', 'Strawberry festival', 'Beach sunset walks'], 'Let\'s Go'],
  ['1519671482749-fd09be7ccebf', 'Why Singles Choose Us', ['Safe, natural connections', 'Every member is screened', 'No apps, no games', 'Real, lasting connections'], 'Learn More'],
  ['1699730164892-d7c433524ff3', 'What You\'ll Experience', ['Events almost every night', 'Perfect group sizes', 'Friendly event hosts', 'Like-minded professionals'], 'Get Started'],
  ['1768116439689-ddbcf440c58c', 'Member Benefits', ['International group trips', 'Adventure with singles', 'Details handled for you', 'Memories and romance'], 'Learn More'],
  ['1511988617509-a57c8a288659', 'Romantic Connections', ['Romance without the hassle', 'Your schedule, your love life', 'Turn adventures into dates', 'Spark connections in real time'], 'Meet New People'],
  ['1770135005669-0094609c733e', 'The Club Promise', ['Everyone is single', 'Always something new', 'Hosts make intros', 'Activities for everyone'], 'Join The Club'],
]
const TRIPS = [['1551632811-561732d1e306', 'Island Trip', ['Waterfalls and hiking', 'Amazing sunsets', 'Surf lessons', 'Luxury stays']], ['1794674755721-286aa8f13ab7', 'Rainforest Trip', ['Kayaking and hiking', 'Exploring the rain forest', 'Animal encounters', 'All planned for you']], ['1629185752152-fe65698ddee4', 'Mountain Trip', ['Zipline adventures', 'Rafting excursions', 'Local culture', 'Cozy cabins']]]
const SPOTS = [['1561063139-e183e66909c4', 'Walk the Riverwalk', ['Waterfront views downtown', 'Restaurants and patios', 'Scenic sunset walks']], ['1609964956781-519678450be5', 'Historic District Nights', ['Lively nightlife', 'Bars and live music', 'Unique culture']], ['1621275471769-e6aa344546d5', 'Sunset Rooftop Bars', ['Skyline and bay views', 'Trendy lounges', 'A great place to meet people']]]
const REVIEWS = [['Beth S.', 'I\'m a member of the singles meetup group. Best thing I have EVER done. It\'s not a dating meet up, but we are all single and do SO MANY FUN things.'], ['Marcus T.', 'Moved here not knowing anyone. Three months in I have a full calendar and a great group of friends.'], ['Lena P.', 'The trips are the highlight. Everything is planned and everyone is in the same boat.']]

function Reviews(){
  const [i, setI] = React.useState(0)
  React.useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % REVIEWS.length), 4000); return () => clearInterval(t) }, [])
  const [n, t] = REVIEWS[i]
  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-6 text-center shadow-xl">
      <p className="text-sm font-semibold">{n}</p><Stars className="mt-1 text-amber-400" size="h-3.5 w-3.5" />
      <p className="mt-3 text-xs italic text-slate-600">{t}</p>
      <div className="mt-4 flex justify-center gap-1.5">{REVIEWS.map((_, k) => <button key={k} type="button" onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-5' : 'w-1.5 bg-slate-300'}`} style={k === i ? { background: OR } : undefined} />)}</div>
    </div>
  )
}

function Main({ go }){
  const join = () => go('join')
  return (
    <div className="min-h-screen font-mont text-slate-800" style={{ background: CREAM }}>
      <section className="relative px-4 pb-12 pt-6 text-center text-white">
        <img src={u('1699730185428-d11054059c7f', 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2f3640]/80" />
        <div className="relative">
          <Logo />
          <M className="mt-6 text-white sm:text-5xl">Singles In Your City!</M>
          <p className="mx-auto mt-3 max-w-xl text-sm italic">Are you a <b>single professional</b> craving real fun, real adventure, and real connection? Start your journey here and find out why joining is the best decision you can make for your social life.</p>
          <VideoMock className="mx-auto mt-5 max-w-md" pill="text-white ring-[#f26a35]" left={u('1630939687530-241d630735df', 600)} right={u('1648474484044-bb82df2f5a1f', 600)} caption={['outside of work and', 'we plan it, you just show up', 'thirty events every month']} />
          <p className="mt-4 text-[11px] italic leading-relaxed">✨ 30+ Local Singles Events Every Month<br />🌍 Exclusive Group Travel to Amazing Destinations<br />💛 A Natural Way to Meet Someone Special</p>
          <div className="mt-4"><Pill onClick={join}>Join The Club Today</Pill></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl items-center gap-8 px-6 py-12 sm:grid-cols-2">
        <div className="text-center">
          <M className="text-slate-800">Meet Fun Singles In Your City Every Day</M>
          <p className="mt-4 text-xs italic text-slate-600">If you're single and looking to live life to the fullest, there are exciting events waiting for you. We bring together local singles for dozens of dynamic events each and every month: outdoor activities, group events, world travel, nights out on the town, and so much more.</p>
          <div className="mt-5"><Pill onClick={join}>Ready to Start?</Pill></div>
        </div>
        <div className="relative mx-auto h-64 w-56">
          <img src={u('1511632765486-a01980e01a18', 500)} alt="" className="absolute inset-0 h-full w-full rotate-6 rounded-lg object-cover shadow-lg" />
          <img src={u('1770563182367-1e1b5c094b02', 500)} alt="" className="absolute inset-0 h-full w-full -rotate-3 rounded-lg object-cover shadow-xl" />
        </div>
      </section>

      <section className="px-4 py-12 text-center" style={{ background: BROWN }}>
        <M className="text-white">Benefits Of Joining</M>
        <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
          {BENEFITS.map(([img, t, list, b]) => (
            <div key={t} className="overflow-hidden rounded-sm pb-5 text-left" style={{ background: CREAM }}>
              <img src={u(img, 500)} alt="" className="aspect-[4/3] w-full object-cover" />
              <p className="px-4 pt-3 font-marker text-xl text-slate-800">{t}</p>
              <ul className="mt-2 px-4 text-[11px] font-semibold italic text-slate-600">{list.map(l => <li key={l}>• {l}</li>)}</ul>
              <div className="mt-4 text-center"><Pill onClick={join}>{b}</Pill></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-12 text-center">
        <img src={u('1758165532022-a68f291317ba', 900)} alt="" className="mx-auto aspect-[2/1] w-full max-w-md object-cover" />
        <M className="mt-6" ><span style={{ color: OR }}>Why Sign Up?</span></M>
        <p className="mx-auto mt-4 max-w-xl text-sm font-semibold italic text-slate-700">We're a social club for singles who want to live life to the fullest while forming new friendships and finding love. Why swipe through dating apps and get ghosted when you can meet people in real life?</p>
        <p className="mx-auto mt-3 max-w-xl text-[11px] italic text-slate-500">Group settings are low-pressure and high-fun, making them the perfect place to meet people. From scavenger hunts to weekend getaways and international travel, there is something for everyone.</p>
        <div className="mt-5"><Pill onClick={join}>Find Out More Today</Pill></div>
      </section>

      <section className="px-4 py-12 text-center text-white" style={{ background: BROWN }}>
        <M>From Your City to Bucket List Destinations</M>
        <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
          {TRIPS.map(([img, t, list]) => (
            <div key={t} className="overflow-hidden rounded-sm pb-4 text-left text-slate-800" style={{ background: CREAM }}>
              <img src={u(img, 500)} alt="" className="aspect-[4/3] w-full object-cover" />
              <p className="px-4 pt-3 text-center font-marker text-xl">{t}</p>
              <ul className="mt-2 px-4 text-[11px] font-semibold">{list.map(l => <li key={l}>• {l}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-8 font-bold">Our Reach Goes Far Beyond the Local Scene</p>
        <p className="mt-2 text-[11px] opacity-75">Your membership includes access to international trips with club members from across the country.</p>
        <div className="mx-auto mt-5 flex max-w-xl flex-wrap justify-center gap-2">{['Costa Rica', 'Iceland', 'Morocco', 'Ireland', 'Peru', 'India', 'Chile'].map(c => <span key={c} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold ring-1 ring-white/25">✈ {c}</span>)}</div>
        <div className="mx-auto mt-6 max-w-md rounded-xl bg-white py-4 text-slate-800"><p className="text-3xl font-bold" style={{ color: OR }}>30</p><p className="text-[10px]">Countries we've traveled to and counting!</p></div>
      </section>

      <section className="px-4 py-12 text-center">
        <M><span style={{ color: OR }}>Explore The City With Other Singles</span></M>
        <p className="mx-auto mt-3 max-w-xl text-[11px] text-slate-600">Instead of going out alone or swiping through apps, imagine exploring the city with a group of fun, adventurous singles who are also looking to meet new people.</p>
        <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-3">
          {SPOTS.map(([img, t, list]) => (
            <div key={t}>
              <img src={u(img, 400)} alt="" className="mx-auto aspect-[4/3] w-40 rounded-[50%] object-cover" />
              <p className="mt-3 text-sm font-bold">{t}</p>
              <ul className="mt-1 text-[10px] text-slate-500">{list.map(l => <li key={l}>· {l}</li>)}</ul>
            </div>
          ))}
        </div>
        <M className="mt-14"><span style={{ color: OR }}>Sick of Endlessly Swiping?</span></M>
        <div className="relative mx-auto mt-6 max-w-2xl">
          <img src={u('1617376431454-8195cf1fd668', 1000)} alt="" className="aspect-video w-full object-cover" />
          <p className="absolute inset-x-0 top-1/2 text-center text-lg font-extrabold text-white [text-shadow:0_2px_8px_rgba(0,0,0,.7)] sm:text-2xl">IN AN AUTHENTIC AND NATURAL WAY</p>
        </div>
        <div className="mt-5"><Pill onClick={join}>We Want To Meet You</Pill></div>
      </section>

      <section className="px-4 py-12 text-center" style={{ background: OR }}>
        <M className="text-white">How it Works!</M>
        <div className="mx-auto mt-6 max-w-md rounded-2xl bg-white p-6 shadow-xl">
          {[['🔑', 'Join Our Club', 'Sign up and become a member of the city\'s most active singles community.'], ['🙌', 'Choose Your Adventure', 'Pick from over 30 events every month: outdoor adventures, private parties, cultural outings and more.'], ['💛', 'Meet Amazing People', 'Make new friends, spark connections, and maybe meet someone special.']].map(([e, t, d]) => (
            <div key={t} className="mb-4 last:mb-0"><p className="font-bold italic" style={{ color: '#a8471f' }}>{e} {t}</p><p className="text-sm">{d}</p></div>
          ))}
        </div>
        <div className="mt-5"><Pill dark onClick={join}>Join The Club</Pill></div>
        <M className="mt-12 text-white">Our Reviews</M>
        <div className="mt-6"><Reviews /></div>
        <div className="mt-5"><Pill dark onClick={join}>Let's Get Started Today</Pill></div>
      </section>

      <section className="relative px-4 py-16 text-center text-white">
        <img src={u('1758524942070-77fcc202045d', 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#3b1d4a]/75" />
        <div className="relative">
          <M>Real People.<br />Real Adventures.<br />Real Connections.</M>
          <p className="mx-auto mt-4 max-w-lg text-xs italic">We bring single professionals together through exciting local events, new adventures and once-in-a-lifetime trips. No apps, no awkward setups, just real connections.</p>
          <div className="mt-5"><Pill onClick={join}>Ready To Join The Club?</Pill></div>
        </div>
      </section>

      <footer className="px-4 py-10 text-center text-[10px] text-slate-600">
        <p className="mx-auto max-w-xl text-xs font-semibold text-slate-800">Atlanta | Austin | Boston | Chicago | Dallas | Denver | Houston | Phoenix | San Diego | Seattle | Tampa</p>
        <div className="mt-6"><Logo dark /></div>
        <p className="mx-auto mt-6 max-w-xl">Any membership can be cancelled for a full refund within three business days of signing the membership agreement. Full details are in the agreement for your state.</p>
        <p className="mt-4">Copyright {new Date().getFullYear()}. All rights reserved. <span style={{ color: OR }}>Privacy Policy. Cookie Policy. Disclaimer.</span></p>
      </footer>
    </div>
  )
}

const VIBES = ['Outdoor adventures', 'Nights out', 'Group travel', 'Food & wine', 'Sports', 'Arts & culture']
function Join(){
  const [picked, setPicked] = React.useState([])
  const [done, setDone] = React.useState(false)
  return (
    <div className="min-h-screen px-4 py-10 font-mont" style={{ background: CREAM }}>
      <div className="text-center"><Logo dark /></div>
      <div className="mx-auto mt-6 max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        {done ? (
          <div className="py-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white" style={{ background: OR }}><LuCheck className="h-7 w-7" /></span>
            <M className="mt-4 text-2xl" ><span style={{ color: OR }}>You're on the list!</span></M>
            <p className="mt-2 text-sm text-slate-500">A membership host will call to set up your first event.</p>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setDone(true) }}>
            <M className="text-center text-2xl"><span style={{ color: OR }}>Join The Club</span></M>
            <p className="mt-1 text-center text-xs text-slate-500">Tell us a little about you. A host will reach out within a day.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2"><Field label="First name" /><Field label="Last name" /><Field label="Email" type="email" /><Field label="Phone" type="tel" /></div>
            <p className="mt-4 text-xs font-semibold">Age range</p>
            <div className="mt-2 flex flex-wrap gap-2">{['25-34', '35-44', '45-54', '55+'].map(a => <label key={a} className="flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1 text-xs"><input type="radio" name="age" className="accent-[#f26a35]" />{a}</label>)}</div>
            <p className="mt-4 text-xs font-semibold">What sounds fun?</p>
            <div className="mt-2 flex flex-wrap gap-2">{VIBES.map(v => { const on = picked.includes(v); return <button key={v} type="button" onClick={() => setPicked(p => on ? p.filter(x => x !== v) : [...p, v])} className={`rounded-full border px-3 py-1 text-xs ${on ? 'border-transparent text-white' : 'border-slate-300'}`} style={on ? { background: OR } : undefined}>{v}</button> })}</div>
            <button type="submit" className="mt-6 w-full rounded-full py-3 text-sm font-bold text-white" style={{ background: OR }}>Join The Club</button>
            <DemoNote />
          </form>
        )}
      </div>
    </div>
  )
}

export default { main: Main, join: Join }
