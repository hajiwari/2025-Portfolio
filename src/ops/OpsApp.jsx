import React from 'react'
import {
  LuLayoutDashboard, LuUsers, LuWorkflow, LuFolderKanban, LuSearch, LuPlus, LuTable, LuSquareKanban,
  LuSlidersHorizontal, LuChevronsRight, LuChevronsLeft, LuChevronLeft, LuSparkles, LuRefreshCw, LuFileText,
  LuHistory, LuSend, LuCopy, LuPencil, LuWebhook, LuSheet, LuMessageSquare, LuMail, LuDatabase, LuCheck,
  LuTriangleAlert, LuClock, LuZoomIn, LuZoomOut, LuMaximize, LuEye, LuVideo, LuFilm, LuScissors, LuPackageCheck,
  LuUserPlus, LuCreditCard, LuClipboardList, LuActivity, LuX, LuPhone, LuCircleCheck, LuCircle, LuGripVertical,
  LuZap, LuFolder, LuCircleX, LuBell, LuWallet, LuCalendar, LuGraduationCap, LuBookOpen, LuVault, LuLayoutGrid,
  LuGlobe, LuPlug, LuNetwork, LuPanelLeftClose, LuMoon, LuLogOut, LuTrash2, LuChevronDown, LuChevronRight, LuMapPin, LuArrowUpDown,
} from 'react-icons/lu'

// In-house ops dashboard, rebuilt with made-up clients. Four areas: an
// overview, the client pipeline (board + table, drag cards between stages),
// a page per client, the workflow builder with live test runs, and internal
// projects. Everything is local state; nothing leaves the page.

const PINK = '#df01df'
const cx = (...a) => a.filter(Boolean).join(' ')

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const STAGES = [
  { id: 'new', label: 'New Client', icon: LuUserPlus },
  { id: 'pay', label: 'Pending Payment', icon: LuCreditCard, slim: true },
  { id: 'form', label: 'Pending Client Form', icon: LuClipboardList, slim: true },
  { id: 'paid', label: 'New Batch Paid', icon: LuCircleCheck },
  { id: 'banked', label: 'Ads Banked', icon: LuPackageCheck },
  { id: 'script', label: 'Scripting', icon: LuPencil },
  { id: 'qa', label: 'Script QA', icon: LuEye },
  { id: 'film', label: 'Filming', icon: LuVideo },
  { id: 'edit', label: 'Editing', icon: LuScissors },
  { id: 'done', label: 'Delivered', icon: LuFilm },
]
const NAMES = ['Brightline Dental', 'Northside HVAC', 'Summit Roofing', 'Clearview Windows', 'Harbor Solar', 'Peak Turf Co.', 'Lantern Events', 'Oakridge Law', 'Bluewave Pools', 'Fernhill Pet Care', 'Atlas Movers', 'Copper Kettle Cafe', 'Redline Auto Detail', 'Granite Countertops', 'Willow Med Spa', 'Ironclad Fitness', 'Coastal Pest Pros', 'Maple Home Health', 'Vista Realty', 'Keystone Plumbing']
const INDUSTRY = ['Dental', 'HVAC', 'Roofing', 'Windows & Doors', 'Solar', 'Lawn & Turf', 'Events', 'Legal Services', 'Pools', 'Pet Care', 'Moving', 'Restaurant', 'Auto Detailing', 'Home Remodeling', 'Med Spa', 'Fitness', 'Pest Control', 'Home Health', 'Real Estate', 'Plumbing']
const COLORS = ['bg-fuchsia-500', 'bg-sky-500', 'bg-amber-500', 'bg-emerald-500', 'bg-violet-500', 'bg-rose-500', 'bg-teal-500', 'bg-indigo-500']
const STAGE_OF = ['new', 'new', 'paid', 'paid', 'paid', 'banked', 'banked', 'banked', 'script', 'script', 'script', 'qa', 'qa', 'film', 'film', 'edit', 'edit', 'done', 'done', 'paid']

const seedClients = () => NAMES.map((name, i) => {
  const stage = STAGE_OF[i]
  const behind = ['paid', 'banked'].includes(stage) && i % 2 === 0
  return {
    id: i + 1, name, stage, plan: i % 3 === 0 ? 'One-time' : 'Growth',
    days: [5, 2, 86, 62, 57, 248, 227, 204, 9, 5, 4, 11, 1, 3, 7, 6, 2, 14, 21, 40][i],
    batch: (i * 7) % 28 + 1, ads: [6, 10, 20][i % 3],
    client: stage === 'banked' && behind ? 'Paused' : 'Active',
    stripe: stage === 'new' ? (i % 2 ? '-' : 'One-time') : behind ? 'Past due' : i % 4 === 0 ? 'Paused' : 'Active',
    delivery: stage === 'new' ? '-' : behind ? 'Behind' : stage === 'done' ? 'Delivered' : 'In production',
    color: COLORS[i % COLORS.length],
    industry: INDUSTRY[i], loc: ['TX', 'FL', 'AZ', 'Online', 'TN', 'OH', 'CA', 'Nationwide (US)'][i % 8],
    mrr: [3800, 4800, 2400, 3500, 4000][i % 5], paid: (i % 4) + 1, payDate: `Dec ${13 - (i % 9)}`,
  }
})

const FLOWS = [
  { id: 'f1', name: 'Booked call → tracker', tag: 'Appointments', tagClass: 'text-sky-300 bg-sky-500/10', ago: '2d ago', live: true, kind: 'client',
    nodes: [['Webhook', 'Calendar booked', LuWebhook], ['Leads Tracker', 'Append row', LuSheet], ['Slack post', '#client-wins', LuMessageSquare], ['Email to client', 'Booked call recap', LuMail], ['CRM', 'Update lead status', LuDatabase]] },
  { id: 'f2', name: 'New lead routing', tag: 'Leads', tagClass: 'text-violet-300 bg-violet-500/10', ago: '5h ago', live: true, kind: 'client',
    nodes: [['Webhook', 'Form submitted', LuWebhook], ['Dedupe', 'Match by phone', LuDatabase], ['Leads Tracker', 'Append row', LuSheet], ['Slack post', '#new-leads', LuMessageSquare]] },
  { id: 'f6', name: 'Old intake form sync', tag: 'Leads', tagClass: 'text-violet-300 bg-violet-500/10', ago: '30d ago', live: false, kind: 'client',
    nodes: [['Webhook', 'Legacy form', LuWebhook], ['Leads Tracker', 'Append row', LuSheet]] },
  { id: 'f3', name: 'Sheets → CRM sync', tag: 'Sync', tagClass: 'text-emerald-300 bg-emerald-500/10', ago: '28m ago', live: true, kind: 'client',
    nodes: [['Schedule', 'Every 15 min', LuClock], ['Leads Tracker', 'Read changed rows', LuSheet], ['CRM', 'Upsert leads', LuDatabase]] },
  { id: 'f4', name: 'Batch delivered notice', tag: 'Delivery', tagClass: 'text-amber-300 bg-amber-500/10', ago: '1d ago', live: true, kind: 'internal',
    nodes: [['Stage change', 'Moved to Delivered', LuZap], ['Slack post', '#delivery', LuMessageSquare], ['Email to client', 'Your ads are ready', LuMail]] },
  { id: 'f5', name: 'Payment failed alert', tag: 'Billing', tagClass: 'text-rose-300 bg-rose-500/10', ago: '3d ago', live: false, kind: 'internal',
    nodes: [['Webhook', 'Invoice failed', LuWebhook], ['Slack post', '#billing', LuMessageSquare], ['CRM', 'Flag account', LuDatabase]] },
]
const LEADS = ['Maria G.', 'Devon P.', 'Alicia R.', 'Tom W.', 'Priya S.', 'Jordan K.', 'Elena V.', 'Chris B.']

const PROJECTS = [
  { id: 'p1', name: 'Q1 client onboarding revamp', owner: 'J', due: 'Jan 15', tasks: [['Rewrite onboarding form', true], ['Auto-create Drive folder', true], ['Welcome email sequence', false], ['Kickoff call checklist', false]] },
  { id: 'p2', name: 'Lead-flow migration to new CRM', owner: 'J', due: 'Jan 30', tasks: [['Map pipeline stages', true], ['Import historical leads', true], ['Rebuild routing workflow', true], ['Turn off old zaps', false], ['QA with 3 live clients', false]] },
  { id: 'p3', name: 'Weekly ROAS report', owner: 'A', due: 'Every Mon', tasks: [['Pull ad spend', true], ['Match booked calls', false], ['Send client summaries', false]] },
  { id: 'p4', name: 'Funnel template library', owner: 'J', due: 'Feb 10', tasks: [['Quiz opt-in', true], ['Book-a-call page', true], ['VSL page', false], ['Thank-you page', false]] },
]

// ---------------------------------------------------------------------------
// Small pieces
// ---------------------------------------------------------------------------

const statusColor = v => ({ Active: 'text-emerald-400', Paused: 'text-amber-400', 'Past due': 'text-fuchsia-400', Behind: 'text-fuchsia-400', 'In production': 'text-sky-400', Delivered: 'text-emerald-400', 'One-time': 'text-sky-400' }[v] || 'text-slate-500')
const Initials = ({ name, color, size = 'h-7 w-7 text-[10px]' }) => <span className={cx('flex shrink-0 items-center justify-center rounded-md font-bold text-white', color, size)}>{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
const Panel = ({ className, children }) => <div className={cx('rounded-xl border border-white/[0.07] bg-[#0b1020]', className)}>{children}</div>
const Btn = ({ children, onClick, primary, className }) => (
  <button type="button" onClick={onClick} className={cx('flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors', primary ? 'text-white hover:brightness-110' : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]', className)} style={primary ? { background: PINK } : undefined}>{children}</button>
)

function Toast({ text }){
  if (!text) return null
  return <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/10 bg-[#1a2030] px-4 py-2.5 text-xs text-slate-200 shadow-2xl"><LuCheck className="h-4 w-4 text-emerald-400" />{text}</div>
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

function Overview({ clients, open, go }){
  const count = s => clients.filter(c => c.stage === s).length
  const attention = clients.filter(c => c.delivery === 'Behind' || c.stripe === 'Past due')
  const kpis = [['Active clients', clients.filter(c => c.client === 'Active').length, '+3 this week', LuUsers], ['In production', clients.filter(c => c.delivery === 'In production').length, 'across 6 stages', LuFilm], ['Needs attention', attention.length, 'behind or past due', LuTriangleAlert], ['Runs today', 248, '99.2% succeeded', LuActivity]]
  return (
    <div className="space-y-5 p-6">
      <div><h1 className="text-xl font-bold text-white">Good morning</h1><p className="text-xs text-slate-500">Here's what moved since yesterday.</p></div>
      <div className="grid grid-cols-4 gap-4">
        {kpis.map(([l, v, s, Icon]) => (
          <Panel key={l} className="p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">{l}<Icon className="h-4 w-4" /></div>
            <p className="mt-2 text-3xl font-bold text-white">{v}</p><p className="mt-1 text-[11px] text-slate-500">{s}</p>
          </Panel>
        ))}
      </div>
      <div className="grid grid-cols-[1.3fr_1fr] gap-4">
        <Panel className="p-4">
          <div className="flex items-center justify-between"><p className="text-sm font-semibold text-white">Pipeline</p><button type="button" onClick={() => go('clients')} className="text-xs text-fuchsia-400">Open board →</button></div>
          <div className="mt-4 space-y-2">
            {STAGES.map(s => {
              const n = count(s.id)
              return (
                <div key={s.id} className="flex items-center gap-3 text-xs">
                  <span className="w-36 truncate text-slate-400">{s.label}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${(n / clients.length) * 100 * 3}%`, maxWidth: '100%', background: PINK }} /></div>
                  <span className="w-6 text-right font-semibold text-slate-300">{n}</span>
                </div>
              )
            })}
          </div>
        </Panel>
        <Panel className="p-4">
          <p className="text-sm font-semibold text-white">Needs attention</p>
          <div className="mt-3 space-y-1.5">
            {attention.slice(0, 6).map(c => (
              <button key={c.id} type="button" onClick={() => open(c.id)} className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-white/5">
                <Initials name={c.name} color={c.color} />
                <span className="flex-1"><span className="block text-xs font-semibold text-slate-200">{c.name}</span><span className="text-[10px] text-slate-500">Batch {c.batch} · {STAGES.find(s => s.id === c.stage).label}</span></span>
                <span className={cx('text-[10px] font-semibold', statusColor(c.stripe === 'Past due' ? 'Past due' : 'Behind'))}>{c.stripe === 'Past due' ? 'Past due' : 'Behind'}</span>
              </button>
            ))}
          </div>
        </Panel>
      </div>
      <Panel className="p-4">
        <p className="text-sm font-semibold text-white">Activity</p>
        <ul className="mt-3 space-y-2 text-xs text-slate-400">
          {[['Booked call → tracker ran for Maria G.', '2m', LuZap], ['Summit Roofing moved to Scripting', '18m', LuSquareKanban], ['Payment collected from Harbor Solar', '1h', LuCreditCard], ['Batch 26 delivered to Brightline Dental', '3h', LuPackageCheck], ['Sheets → CRM sync updated 14 leads', '4h', LuRefreshCw]].map(([t, a, Icon]) => (
            <li key={t} className="flex items-center gap-3"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/5"><Icon className="h-3.5 w-3.5 text-slate-300" /></span><span className="flex-1">{t}</span><span className="text-slate-600">{a}</span></li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Clients: board + table
// ---------------------------------------------------------------------------

function ClientCard({ c, open, onDragStart }){
  const tone = c.delivery === 'Behind' ? 'border-l-fuchsia-500' : 'border-l-emerald-500'
  return (
    <div draggable onDragStart={e => onDragStart(e, c.id)} onClick={() => open(c.id)} className={cx('group cursor-pointer rounded-lg border border-l-2 border-white/[0.06] bg-[#0f1526] p-3 transition-colors hover:bg-[#141b2f]', tone)}>
      <div className="flex items-center gap-2">
        <LuGripVertical className="h-3.5 w-3.5 shrink-0 text-slate-600 opacity-0 group-hover:opacity-100" />
        <Initials name={c.name} color={c.color} size="h-6 w-6 text-[9px]" />
        <span className="flex-1 truncate text-xs font-semibold text-slate-200">{c.name}</span>
        <span className={cx('text-[11px] font-bold', c.days > 30 ? 'text-fuchsia-400' : 'text-slate-400')}>{c.days}d</span>
      </div>
      <p className="ml-[3.25rem] mt-0.5 text-[11px] text-slate-500">{c.stage === 'new' ? 'New Client' : `Batch ${c.batch} · ${c.ads} ads`}</p>
      <div className="mt-2.5 grid grid-cols-3 gap-1 border-t border-white/5 pt-2 text-[9px] uppercase tracking-wider text-slate-500">
        {[['Client', c.client], ['Stripe', c.stripe], ['Delivery', c.delivery]].map(([k, v]) => <span key={k}>{k}<b className={cx('mt-0.5 block text-[10px] normal-case tracking-normal', statusColor(v))}>{v}</b></span>)}
      </div>
    </div>
  )
}

function Clients({ clients, setClients, open, toast }){
  const [view, setView] = React.useState('table')
  const [tab, setTab] = React.useState('All')
  const [q, setQ] = React.useState('')
  const [onlyAttention, setOnlyAttention] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState({ pay: true, form: true })
  const [over, setOver] = React.useState(null)
  const list = clients.filter(c => (tab === 'All' || c.plan === tab) && c.name.toLowerCase().includes(q.toLowerCase()) && (!onlyAttention || c.delivery === 'Behind' || c.stripe === 'Past due'))
  const drag = (e, id) => e.dataTransfer.setData('text/plain', String(id))
  const drop = (e, stage) => {
    e.preventDefault(); setOver(null)
    const id = +e.dataTransfer.getData('text/plain')
    const c = clients.find(x => x.id === id)
    if (!c || c.stage === stage) return
    setClients(cs => cs.map(x => x.id === id ? { ...x, stage, days: 0, delivery: stage === 'done' ? 'Delivered' : stage === 'new' ? '-' : 'In production' } : x))
    toast(`${c.name} moved to ${STAGES.find(s => s.id === stage).label} · Slack notified`)
  }
  const tabs = [['All', clients.length], ['Growth', clients.filter(c => c.plan === 'Growth').length], ['One-time', clients.filter(c => c.plan === 'One-time').length]]

  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-center gap-4">
        <div><h1 className="text-lg font-bold text-white">Clients</h1><p className="text-[11px] text-slate-500">{clients.length} clients</p></div>
        <div className="flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
          {[['table', 'Table', LuTable], ['board', 'Board', LuSquareKanban]].map(([id, l, Icon]) => <button key={id} type="button" onClick={() => setView(id)} className={cx('flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold', view === id ? 'bg-white text-slate-900' : 'text-slate-400')}><Icon className="h-3.5 w-3.5" />{l}</button>)}
        </div>
        <Btn primary className="ml-auto" onClick={() => { const id = Date.now(); setClients(cs => [{ id, name: 'New client', stage: 'new', plan: 'Growth', days: 0, batch: 1, ads: 10, client: 'Active', stripe: '-', delivery: '-', color: 'bg-fuchsia-500', industry: 'Not set', loc: '-', mrr: 0, paid: 0, payDate: 'Dec 14' }, ...cs]); toast('Client added to New Client') }}><LuPlus className="h-3.5 w-3.5" /> New Client</Btn>
      </div>
      <div className="mt-4 flex gap-5 border-b border-white/[0.07] text-xs">
        {tabs.map(([t, n]) => <button key={t} type="button" onClick={() => setTab(t)} className={cx('-mb-px flex items-center gap-1.5 border-b-2 pb-2 font-semibold', tab === t ? 'border-fuchsia-500 text-white' : 'border-transparent text-slate-500')}>{t === 'All' ? 'All Clients' : `${t} Clients`}<span className="rounded bg-white/10 px-1.5 text-[10px]">{n}</span></button>)}
      </div>
      <div className="mt-2.5 flex items-center gap-4 text-[11px] text-slate-400">
        {[['Growth | To Launch', 'Growth', c => ['new', 'pay', 'form'].includes(c.stage)], ['Growth | Active', 'Growth', c => c.client === 'Active'], ['One-time | To Launch', 'One-time', c => ['new', 'pay', 'form'].includes(c.stage)]].map(([l, plan, f]) => <button key={l} type="button" onClick={() => setTab(plan)} className="flex items-center gap-1.5 hover:text-slate-200"><LuUsers className="h-3 w-3" />{l} <span className="text-slate-500">{clients.filter(c => c.plan === plan && f(c)).length}</span></button>)}
        <button type="button" onClick={() => toast('View saved')} className="flex items-center gap-1 hover:text-slate-200"><LuPlus className="h-3 w-3" />Save view</button>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <label className="flex w-56 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-400"><LuSearch className="h-3.5 w-3.5" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search clients" className="w-full bg-transparent text-slate-200 outline-none placeholder:text-slate-500" /></label>
        <Btn><LuSlidersHorizontal className="h-3.5 w-3.5" /> Filters</Btn>
        <div className="ml-auto flex rounded-lg border border-white/10 p-0.5 text-xs">
          <button type="button" onClick={() => setOnlyAttention(false)} className={cx('rounded-md px-2.5 py-1', !onlyAttention ? 'bg-white/10 text-white' : 'text-slate-500')}>All</button>
          <button type="button" onClick={() => setOnlyAttention(true)} className={cx('rounded-md px-2.5 py-1', onlyAttention ? 'bg-white/10 text-white' : 'text-slate-500')}>Needs attention <b className="text-fuchsia-400">{clients.filter(c => c.delivery === 'Behind' || c.stripe === 'Past due').length}</b></button>
        </div>
        <Btn onClick={() => setCollapsed({})}><LuChevronsRight className="h-3.5 w-3.5" /> Expand all</Btn>
        <Btn onClick={() => setCollapsed(Object.fromEntries(STAGES.filter(s => !list.some(c => c.stage === s.id)).map(s => [s.id, true])))}><LuChevronsLeft className="h-3.5 w-3.5" /> Collapse empty</Btn>
      </div>

      {view === 'board' ? (
        <div className="mt-4 flex min-h-0 flex-1 gap-3 overflow-x-auto pb-3 [scrollbar-color:#334155_transparent] [scrollbar-width:thin]">
          {STAGES.map(s => {
            const items = list.filter(c => c.stage === s.id)
            const Icon = s.icon
            const isOver = over === s.id
            const zone = { onDragOver: e => { e.preventDefault(); setOver(s.id) }, onDragLeave: () => setOver(o => (o === s.id ? null : o)), onDrop: e => drop(e, s.id) }
            if (collapsed[s.id]) {
              return (
                <button key={s.id} type="button" {...zone} onClick={() => setCollapsed(c => ({ ...c, [s.id]: false }))} className={cx('flex w-10 shrink-0 flex-col items-center gap-2 rounded-xl border py-3 text-[11px] font-semibold text-slate-400', isOver ? 'border-fuchsia-500 bg-fuchsia-500/10' : 'border-white/[0.07] bg-[#080d1a]')}>
                  <span className="text-slate-500">{items.length}</span><Icon className="h-3.5 w-3.5 text-fuchsia-400" /><span className="[writing-mode:vertical-rl]">{s.label}</span>
                </button>
              )
            }
            return (
              <div key={s.id} {...zone} className={cx('flex w-64 shrink-0 flex-col rounded-xl border p-3 transition-colors', isOver ? 'border-fuchsia-500 bg-fuchsia-500/[0.06]' : 'border-white/[0.07] bg-[#080d1a]')}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 rounded-md bg-white/[0.06] px-2 py-1 text-xs font-semibold text-slate-200"><Icon className="h-3.5 w-3.5 text-fuchsia-400" />{s.label}</span>
                  <button type="button" onClick={() => setCollapsed(c => ({ ...c, [s.id]: true }))} aria-label={`Collapse ${s.label}`} className="text-slate-500 hover:text-slate-300"><LuChevronsLeft className="h-3.5 w-3.5" /></button>
                </div>
                <div className="mt-2 flex gap-1.5 text-[10px] text-slate-400"><span className="flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5"><LuUsers className="h-3 w-3" /><b className="text-slate-200">{items.length}</b> clients</span>{items.length > 0 && <span className="flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5"><LuVideo className="h-3 w-3" /><b className="text-slate-200">{items.reduce((a, c) => a + c.ads, 0)}</b> ads</span>}</div>
                <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-0.5">
                  {items.map(c => <ClientCard key={c.id} c={c} open={open} onDragStart={drag} />)}
                  {!items.length && <p className="rounded-lg border border-dashed border-white/10 py-6 text-center text-[11px] text-slate-600">Drop a client here</p>}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <Panel className="mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full whitespace-nowrap text-left text-[11px]">
              <thead className="border-b border-white/[0.06] text-[10px] text-slate-500"><tr>{['Client', 'Plan', 'Client Status', 'Creative Stage', 'Batch', 'Delivery', 'MRR', 'Payment', 'Industry / Location'].map(h => <th key={h} className="px-3 py-2.5 font-medium">{h}</th>)}</tr></thead>
              <tbody>
                {list.map(c => {
                  const stage = STAGES.find(s => s.id === c.stage).label
                  const tone = v => ({ Active: 'bg-emerald-500/10 text-emerald-400', Paused: 'bg-amber-500/10 text-amber-400', 'Past due': 'bg-fuchsia-500/10 text-fuchsia-400', Behind: 'bg-fuchsia-500/10 text-fuchsia-400', 'In production': 'bg-sky-500/10 text-sky-400', Delivered: 'bg-emerald-500/10 text-emerald-400', 'One-time': 'bg-sky-500/10 text-sky-400' }[v] || 'bg-white/5 text-slate-400')
                  return (
                    <tr key={c.id} onClick={() => open(c.id)} className="cursor-pointer border-t border-white/[0.04] text-slate-300 hover:bg-white/[0.03]">
                      <td className="px-3 py-2"><span className="flex items-center gap-2.5"><Initials name={c.name} color={c.color} /><span><b className="block font-semibold text-slate-100">{c.name}</b><span className="text-[10px] text-slate-500">{c.name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}</span></span><span className="ml-1 flex gap-1 text-slate-500"><LuFileText className="h-3 w-3" /><LuFolder className="h-3 w-3" /></span></span></td>
                      <td className="px-3"><span className={cx('rounded-md px-1.5 py-0.5 text-[10px] font-semibold', c.plan === 'Growth' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-fuchsia-500/10 text-fuchsia-400')}>{c.plan === 'Growth' ? 'Growth' : 'Creative'}</span></td>
                      <td className="px-3"><span className={cx('rounded-md px-1.5 py-0.5 text-[10px] font-semibold', tone(c.client))}>● {c.client}</span></td>
                      <td className="px-3"><span className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold bg-white/5 text-slate-300">● {stage} <LuChevronDown className="inline h-3 w-3" /></span> <b className={cx('ml-1 text-[10px]', c.days > 30 ? 'text-fuchsia-400' : c.days > 10 ? 'text-amber-400' : 'text-slate-500')}>{c.days}d</b></td>
                      <td className="px-3"><b className="block font-semibold text-slate-200">Batch {c.batch}</b><span className="text-[10px] text-slate-500">{c.paid} paid · {Math.max(0, c.paid - 1)} delivered</span></td>
                      <td className="px-3"><span className={cx('rounded-md px-1.5 py-0.5 text-[10px] font-semibold', tone(c.delivery))}>● {c.delivery === '-' ? 'Not started' : c.delivery}</span></td>
                      <td className="px-3"><b className="block font-semibold text-slate-200">${c.mrr.toLocaleString()}</b><span className="text-[10px] text-slate-500">${(c.mrr * c.paid).toLocaleString()} collected</span></td>
                      <td className="px-3"><span className={cx('rounded-md px-1.5 py-0.5 text-[10px] font-semibold', tone(c.stripe))}>● {c.stripe === '-' ? 'None' : c.stripe}</span><span className="mt-0.5 block text-[10px] text-slate-500">{c.payDate} · today</span></td>
                      <td className="px-3"><span className="block text-slate-300">{c.industry}</span><span className="flex items-center gap-1 text-[10px] text-slate-500"><LuMapPin className="h-2.5 w-2.5" />{c.loc}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-4 border-t border-white/[0.06] px-3 py-2.5 text-[11px] text-slate-500">
            <span>1-{list.length} of {list.length}</span><span>MRR <b className="text-slate-300">${list.reduce((a, c) => a + c.mrr, 0).toLocaleString()}</b></span>
            <span className="rounded-md border border-white/10 px-2 py-0.5">20 per page</span>
            <span className="ml-auto flex gap-1">{[1, 2, 3].map(n => <span key={n} className={cx('flex h-6 w-6 items-center justify-center rounded-md', n === 1 ? 'border border-fuchsia-500/50 text-white' : '')}>{n}</span>)}</span>
          </div>
        </Panel>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// One client
// ---------------------------------------------------------------------------

const BATCH_STEPS = ['Script', 'Script QA', 'Film', 'Edit', 'Delivered']
function ClientPage({ c, back, setClients, toast }){
  const [tab, setTab] = React.useState('Overview')
  const [thinking, setThinking] = React.useState(false)
  const [step, setStep] = React.useState(1)
  const [docs, setDocs] = React.useState({ 'Onboarding Form': true, 'Service Agreement': true, 'Brand Guide': false })
  const refresh = () => { setThinking(true); setTimeout(() => setThinking(false), 1400) }
  return (
    <div className="grid grid-cols-[1fr_19rem] gap-5 p-6">
      <div className="min-w-0 space-y-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={back} aria-label="Back to clients" className="text-slate-400 hover:text-white"><LuChevronLeft className="h-5 w-5" /></button>
          <Initials name={c.name} color={c.color} size="h-14 w-14 text-lg rounded-xl" />
          <div>
            <h1 className="text-xl font-bold text-white">{c.name}</h1>
            <div className="mt-1 flex gap-1.5 text-[10px] font-semibold"><span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-400">● {c.client}</span><span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-400">{c.plan}</span></div>
          </div>
          <div className="ml-auto flex gap-3 text-slate-500"><LuFileText className="h-4 w-4" /><LuHistory className="h-4 w-4" /></div>
        </div>
        <div className="flex gap-5 border-b border-white/[0.07] text-xs">{['Overview', 'Growth Partner', 'Training'].map(t => <button key={t} type="button" onClick={() => setTab(t)} className={cx('-mb-px border-b-2 pb-2 font-semibold', tab === t ? 'border-fuchsia-500 text-white' : 'border-transparent text-slate-500')}>{t}</button>)}</div>

        <Panel className="p-4">
          <div className="flex items-center justify-between"><p className="flex items-center gap-2 text-sm font-semibold text-white"><LuSparkles className="h-4 w-4 text-violet-400" /> AI overview</p><button type="button" onClick={refresh} aria-label="Refresh summary"><LuRefreshCw className={cx('h-4 w-4 text-slate-400', thinking && 'animate-spin')} /></button></div>
          {thinking ? <div className="mt-3 space-y-2">{[90, 75, 82, 60].map(w => <div key={w} className="h-3 animate-pulse rounded bg-white/5" style={{ width: `${w}%` }} />)}</div> : (
            <>
              <p className="mt-3 text-xs text-slate-300">On track overall. Batch {c.batch} is in {BATCH_STEPS[step]}; payment is current and the last delivery landed two days early.</p>
              <dl className="mt-3 space-y-1.5 text-xs">
                {[['Client', 'Responsive in Slack, approved last scripts same day.'], ['Stripe', `${c.stripe} · retainer renews on the 1st.`], ['Production', `${c.ads} ads this batch, 2 creators assigned.`], ['Ads', 'Top hook is the 3-second testimonial cut.']].map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-20 shrink-0"><span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">{k}</span></dt><dd className="text-slate-400">{v}</dd></div>)}
              </dl>
            </>
          )}
        </Panel>

        <Panel className="p-4">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-white">Batches</p>
            <select value={step} onChange={e => setStep(+e.target.value)} className="rounded-md border border-white/10 bg-[#0f1526] px-2 py-1 text-[11px] text-slate-200">{BATCH_STEPS.map((s, i) => <option key={s} value={i}>{s}</option>)}</select>
            <span className="text-[11px] text-slate-500">{c.days}d</span>
            <span className="rounded-md bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold text-sky-400">● {step === 4 ? 'Delivered' : 'In Production'}</span>
            <Btn className="ml-auto" onClick={() => toast(`Update posted to #${c.name.toLowerCase().replace(/[^a-z]+/g, '-')}`)}><LuMessageSquare className="h-3.5 w-3.5" /> Slack message</Btn>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-1.5">{BATCH_STEPS.map((s, i) => <div key={s}><div className="h-1 rounded-full transition-colors duration-500" style={{ background: i < step ? '#10b981' : i === step ? PINK : 'rgba(255,255,255,.08)' }} /><p className={cx('mt-1 text-[10px]', i <= step ? 'text-slate-300' : 'text-slate-600')}>{s}</p></div>)}</div>
          <table className="mt-3 w-full text-left text-xs">
            <thead className="text-[10px] text-slate-500"><tr>{['Delivery', 'Status', 'Paid', 'Package', 'Ads'].map(h => <th key={h} className="py-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody className="text-slate-300">
              <tr className="border-t border-white/5 bg-fuchsia-500/[0.05]"><td className="py-2.5 font-semibold text-white">Batch {c.batch}</td><td><span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px]">● {BATCH_STEPS[step]}</span></td><td>$2,400</td><td>{c.ads} ads · 2 creators</td><td>{c.ads} / {step === 4 ? c.ads : 0}</td></tr>
              <tr className="border-t border-white/5"><td className="py-2.5 font-semibold text-white">Batch {Math.max(1, c.batch - 2)}</td><td><span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] text-emerald-400">● Delivered</span></td><td>$2,400</td><td>{c.ads} ads · 2 creators</td><td>{c.ads} / {c.ads}</td></tr>
            </tbody>
          </table>
        </Panel>
      </div>

      <div className="space-y-4">
        <Panel className="p-4">
          <p className="text-sm font-semibold text-white">Timeline</p>
          {[['First payment', 'Sep 3'], ['Goal launch', 'Sep 20 · on time'], ['Live', 'Sep 18']].map(([k, v]) => <p key={k} className="mt-2 flex items-center gap-2 text-xs text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-500" />{k}<span className="ml-auto text-slate-300">{v}</span></p>)}
        </Panel>
        <Panel className="p-4">
          <p className="text-sm font-semibold text-white">Billing</p>
          {[['Retainer', '$2,400 / mo'], ['Collected', '$21,600'], ['Last payment', 'Dec 1']].map(([k, v]) => <p key={k} className="mt-2 flex text-xs text-slate-400">{k}<span className="ml-auto text-slate-300">{v}</span></p>)}
          <p className="mt-2 flex text-xs text-slate-400">Stripe<span className={cx('ml-auto font-semibold', statusColor(c.stripe))}>● {c.stripe}</span></p>
        </Panel>
        <Panel className="p-4">
          <p className="text-sm font-semibold text-white">Docs &amp; files</p>
          <div className="mt-2 space-y-1.5">
            {['Central Doc', 'Drive folder', 'Leads Tracker'].map(d => <p key={d} className="flex items-center gap-2 rounded-lg border border-white/5 px-3 py-2 text-xs text-slate-300"><LuFolder className="h-3.5 w-3.5 text-slate-500" />{d}</p>)}
            {Object.entries(docs).map(([d, ok]) => (
              <button key={d} type="button" onClick={() => setDocs(x => ({ ...x, [d]: !x[d] }))} className="flex w-full items-center gap-2 rounded-lg border border-white/5 px-3 py-2 text-left text-xs text-slate-300 hover:bg-white/[0.03]">
                <LuFileText className="h-3.5 w-3.5 text-slate-500" />{d}
                <span className={cx('ml-auto flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold', ok ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400')}>{ok ? <LuCircleCheck className="h-3 w-3" /> : <LuClock className="h-3 w-3" />}{ok ? 'Done' : 'Waiting'}</span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel className="p-4">
          <p className="text-sm font-semibold text-white">Contacts</p>
          <p className="mt-2 flex items-center gap-2 text-xs text-slate-400"><LuUsers className="h-3.5 w-3.5" /> Owner · sample contact</p>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-slate-400"><LuMail className="h-3.5 w-3.5" /> owner@client.example</p>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-slate-400"><LuPhone className="h-3.5 w-3.5" /> (555) 010-0000</p>
        </Panel>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Workflows: builder canvas + runs
// ---------------------------------------------------------------------------

function Workflows({ toast }){
  const [kind, setKind] = React.useState('client')
  const [flows, setFlows] = React.useState(FLOWS)
  const [sel, setSel] = React.useState('f1')
  const [zoom, setZoom] = React.useState(1)
  const [active, setActive] = React.useState(-1)
  const [runs, setRuns] = React.useState(() => LEADS.slice(0, 4).map((l, i) => ({ id: i, lead: l, at: `${i * 7 + 3}m ago`, steps: 5, fail: i === 2 ? 2 : -1 })))
  const [filter, setFilter] = React.useState('All')
  const [q, setQ] = React.useState('')
  const flow = flows.find(f => f.id === sel) || flows[0]
  const shown = flows.filter(f => f.kind === kind && f.name.toLowerCase().includes(q.toLowerCase()))
  const timer = React.useRef([])
  React.useEffect(() => () => timer.current.forEach(clearTimeout), [])

  const test = () => {
    if (active >= 0) return
    const n = flow.nodes.length
    for (let i = 0; i <= n; i++) {
      timer.current.push(setTimeout(() => {
        setActive(i < n ? i : -1)
        if (i === n) {
          const lead = LEADS[Math.floor(Math.random() * LEADS.length)]
          setRuns(r => [{ id: Date.now(), lead, at: 'just now', steps: n, fail: -1, fresh: true }, ...r].slice(0, 6))
          toast(`Test run passed: ${n} of ${n} steps`)
        }
      }, 450 * (i + 1)))
    }
  }
  const setLive = v => setFlows(fs => fs.map(f => f.id === flow.id ? { ...f, live: v } : f))
  const runsShown = runs.filter(r => filter === 'All' || (filter === 'Failed' ? r.fail >= 0 : r.fail < 0))

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-white">Workflows</h1>
        <div className="flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">{[['client', 'Client', LuWorkflow], ['internal', 'Internal', LuVideo]].map(([id, l, Icon]) => <button key={id} type="button" onClick={() => { setKind(id); setSel(flows.find(f => f.kind === id).id) }} className={cx('flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold', kind === id ? 'bg-white/10 text-white' : 'text-slate-500')}><Icon className="h-3.5 w-3.5" />{l}</button>)}</div>
        <label className="ml-auto flex w-56 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-400"><LuSearch className="h-3.5 w-3.5" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search workflows" className="w-full bg-transparent text-slate-200 outline-none placeholder:text-slate-500" /></label>
        <Btn primary onClick={() => { const id = `n${Date.now()}`; setFlows(fs => [...fs, { id, name: 'Untitled flow', tag: 'Draft', tagClass: 'text-slate-300 bg-white/10', ago: 'now', live: false, kind, nodes: [['Webhook', 'Pick a trigger', LuWebhook], ['Action', 'Add a step', LuPlus]] }]); setSel(id); toast('Draft flow created') }}><LuPlus className="h-3.5 w-3.5" /> New flow</Btn>
      </div>

      <div className="grid grid-cols-[13rem_1fr] gap-4">
        <Panel className="h-fit p-2">
          {shown.filter(f => f.live || f.tag === 'Draft').map(f => (
            <button key={f.id} type="button" onClick={() => setSel(f.id)} className={cx('mb-1 w-full rounded-lg px-3 py-2.5 text-left', f.id === flow.id ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]')}>
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-200"><span className="truncate">{f.name}</span><span className={cx('ml-auto h-1.5 w-1.5 shrink-0 rounded-full', f.live ? 'bg-emerald-400' : 'bg-slate-600')} /></span>
              <span className="mt-1 flex items-center gap-2 text-[10px] text-slate-500"><span className={cx('rounded px-1.5 py-0.5 font-semibold', f.tagClass)}>{f.tag}</span>{f.ago}</span>
            </button>
          ))}
          {shown.some(f => !f.live && f.tag !== 'Draft') && (
            <details open={!flow.live || undefined} className="group px-1 pt-1">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500"><LuChevronRight className="h-3 w-3 transition-transform group-open:rotate-90" />Inactive {shown.filter(f => !f.live && f.tag !== 'Draft').length}</summary>
              {shown.filter(f => !f.live && f.tag !== 'Draft').map(f => (
                <button key={f.id} type="button" onClick={() => setSel(f.id)} className={cx('mb-1 w-full rounded-lg px-3 py-2.5 text-left opacity-70', f.id === flow.id ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]')}>
                  <span className="block truncate text-xs font-semibold text-slate-300">{f.name}</span>
                  <span className="mt-1 flex items-center gap-2 text-[10px] text-slate-500"><span className={cx('rounded px-1.5 py-0.5 font-semibold', f.tagClass)}>{f.tag}</span>{f.ago}</span>
                </button>
              ))}
            </details>
          )}
          {!shown.length && <p className="p-3 text-xs text-slate-500">No flows match.</p>}
        </Panel>

        <div className="min-w-0 space-y-4">
          <Panel className="p-4">
            <div className="flex items-center gap-2">
              <p className="truncate whitespace-nowrap text-sm font-semibold text-white">{flow.name}</p>
              <span className="flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-400"><LuCheck className="h-3 w-3" />{runs.filter(r => r.fail < 0).length}</span>
              <span className="flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-400"><LuTriangleAlert className="h-3 w-3" />{runs.filter(r => r.fail >= 0).length}</span>
              <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-400"><LuClock className="h-3 w-3" />{flow.ago}</span>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <Btn onClick={test} className="border-sky-500/40 text-sky-300"><LuSend className="h-3.5 w-3.5" />{active >= 0 ? 'Running…' : 'Send test'}</Btn>
                <Btn onClick={() => toast('Scheduler: every 15 minutes')}><LuCopy className="h-3.5 w-3.5" /> Scheduler</Btn>
                <Btn><LuPencil className="h-3.5 w-3.5" /> Edit</Btn>
                <Btn onClick={() => toast('Delete is disabled in the demo')} className="text-slate-500"><LuTrash2 className="h-3.5 w-3.5" /><span className="sr-only">Delete</span></Btn>
                <div className="flex rounded-lg border border-white/10 p-0.5 text-[11px]">{[['Test', null], ['Live', true], ['Off', false]].map(([l, v]) => <button key={l} type="button" onClick={() => v !== null && setLive(v)} className={cx('flex items-center gap-1 rounded-md px-2 py-1', (v === true && flow.live) || (v === false && !flow.live) ? 'bg-white/10 text-white' : 'text-slate-500')}><span className={cx('h-1.5 w-1.5 rounded-full', v ? 'bg-emerald-400' : 'bg-slate-500')} />{l}</button>)}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1"><LuWorkflow className="h-3.5 w-3.5" /> {flow.nodes.length} Steps</span>
              <span className="flex items-center gap-2"><button type="button" onClick={() => setZoom(z => Math.max(0.7, z - 0.1))} aria-label="Zoom out"><LuZoomOut className="h-3.5 w-3.5" /></button>{Math.round(zoom * 100)}%<button type="button" onClick={() => setZoom(z => Math.min(1.3, z + 0.1))} aria-label="Zoom in"><LuZoomIn className="h-3.5 w-3.5" /></button><button type="button" onClick={() => setZoom(1)} aria-label="Reset zoom"><LuMaximize className="h-3.5 w-3.5" /></button></span>
            </div>
            <div className="mt-2 overflow-hidden rounded-lg border border-white/5 bg-[radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:14px_14px]">
              <div className="flex items-center justify-center px-4 py-12 transition-transform" style={{ transform: `scale(${zoom})` }}>
                {flow.nodes.map(([t, d, Icon], i) => {
                  const lit = active === i
                  const done = active > i || (active === -1 && flow.live)
                  return (
                    <React.Fragment key={t + i}>
                      {i > 0 && (() => { const on = active >= i || (active === -1 && flow.live); const dot = cx('h-2 w-2 shrink-0 rounded-full transition-colors duration-300', on ? 'bg-emerald-400' : 'bg-white/20'); return <span className="flex shrink-0 items-center"><span className={dot} /><span className={cx('h-0.5 w-5 transition-colors duration-300', on ? 'bg-emerald-500' : 'bg-white/10')} /><span className={dot} /></span> })()}
                      <div className={cx('flex min-w-0 max-w-44 flex-1 items-center gap-2 rounded-xl border px-3 py-3 transition-all duration-300', lit ? 'scale-105 border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_rgba(16,185,129,.45)]' : done ? 'border-emerald-500/50 bg-emerald-500/[0.06]' : 'border-white/10 bg-white/[0.03]')}>
                        <span className={cx('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg', done || lit ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-400')}><Icon className="h-3.5 w-3.5" /></span>
                        <span className="min-w-0"><span className="block truncate text-xs font-semibold text-slate-100">{t}</span><span className="block truncate text-[10px] text-slate-500">{d}</span></span>
                      </div>
                    </React.Fragment>
                  )
                })}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">Updates <span className="flex items-center gap-1 rounded border border-white/10 px-2 py-1 text-slate-300"><LuWebhook className="h-3 w-3" /> Webhook</span><span className="rounded border border-white/10 px-2 py-1">Field <b className="text-slate-300">Auto</b></span><span className="rounded border border-white/10 px-2 py-1">Column <b className="text-slate-300">Status</b></span></div>
          </Panel>

          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3"><p className="text-sm font-semibold text-white">Runs</p><div className="flex gap-1 text-[11px]">{['All', 'Leads', 'Failed'].map(f => <button key={f} type="button" onClick={() => setFilter(f)} className={cx('rounded-md px-2 py-1', filter === f ? 'bg-white/10 text-white' : 'text-slate-500')}>{f}</button>)}</div></div>
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-slate-500"><tr><th className="px-4 py-2">When</th><th>Lead</th><th>Source</th><th>Steps</th><th className="pr-4 text-right">Result</th></tr></thead>
              <tbody>
                {runsShown.map(r => (
                  <tr key={r.id} className={cx('border-t border-white/5 text-slate-300', r.fresh && 'bg-emerald-500/[0.05]')}>
                    <td className="px-4 py-2.5 text-slate-500">{r.at}</td><td className="font-semibold">{r.lead}</td><td className="text-slate-500">Meta lead form</td>
                    <td><span className="flex gap-1">{Array.from({ length: r.steps }, (_, i) => <span key={i} className={cx('h-4 w-4 rounded', r.fail === i ? 'bg-rose-500/70' : r.fail >= 0 && i > r.fail ? 'bg-white/10' : 'bg-emerald-500/60')} />)}</span></td>
                    <td className="pr-4 text-right">{r.fail >= 0 ? <span className="inline-flex items-center gap-1 text-rose-400"><LuCircleX className="h-3.5 w-3.5" /> Failed</span> : <span className="inline-flex items-center gap-1 text-emerald-400"><LuCircleCheck className="h-3.5 w-3.5" /> Success</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Internal projects
// ---------------------------------------------------------------------------

function Projects({ toast }){
  const [projects, setProjects] = React.useState(PROJECTS)
  const [draft, setDraft] = React.useState({})
  const toggle = (pid, ti) => setProjects(ps => ps.map(p => p.id === pid ? { ...p, tasks: p.tasks.map((t, i) => i === ti ? [t[0], !t[1]] : t) } : p))
  const add = pid => {
    const text = (draft[pid] || '').trim()
    if (!text) return
    setProjects(ps => ps.map(p => p.id === pid ? { ...p, tasks: [...p.tasks, [text, false]] } : p))
    setDraft(d => ({ ...d, [pid]: '' }))
    toast('Task added')
  }
  return (
    <div className="p-6">
      <div className="flex items-center"><div><h1 className="text-lg font-bold text-white">Projects</h1><p className="text-[11px] text-slate-500">Internal work: systems, templates and reporting</p></div></div>
      <div className="mt-5 grid grid-cols-2 gap-4">
        {projects.map(p => {
          const done = p.tasks.filter(t => t[1]).length
          const pct = Math.round((done / p.tasks.length) * 100)
          return (
            <Panel key={p.id} className="p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5"><LuFolderKanban className="h-4 w-4 text-fuchsia-400" /></span>
                <div className="flex-1"><p className="text-sm font-semibold text-white">{p.name}</p><p className="text-[11px] text-slate-500">Due {p.due} · {done}/{p.tasks.length} done</p></div>
                <span className="text-sm font-bold" style={{ color: pct === 100 ? '#10b981' : PINK }}>{pct}%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: pct === 100 ? '#10b981' : PINK }} /></div>
              <ul className="mt-3 space-y-1">
                {p.tasks.map(([t, ok], i) => (
                  <li key={t + i}><button type="button" onClick={() => toggle(p.id, i)} className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-xs hover:bg-white/[0.03]">
                    {ok ? <LuCircleCheck className="h-4 w-4 text-emerald-400" /> : <LuCircle className="h-4 w-4 text-slate-600" />}<span className={ok ? 'text-slate-500 line-through' : 'text-slate-200'}>{t}</span>
                  </button></li>
                ))}
              </ul>
              <form onSubmit={e => { e.preventDefault(); add(p.id) }} className="mt-2 flex items-center gap-2 rounded-md border border-white/5 px-2 py-1.5">
                <LuPlus className="h-3.5 w-3.5 text-slate-500" /><input value={draft[p.id] || ''} onChange={e => setDraft(d => ({ ...d, [p.id]: e.target.value }))} placeholder="Add a task" className="flex-1 bg-transparent text-xs text-slate-200 outline-none placeholder:text-slate-600" />
              </form>
            </Panel>
          )
        })}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------

// Sidebar mirrors the real tool's grouping. Only the four built areas open;
// the rest are there for the layout and say so when clicked.
const NAV = [
  [null, [['overview', 'Overview', LuLayoutDashboard]]],
  ['Clients', [['clients', 'Clients', LuUsers], ['-payments', 'Payments', LuCreditCard], ['-finance', 'Finance', LuWallet], ['-meetings', 'Meetings', LuCalendar], ['-academy', 'Academy', LuGraduationCap, 'Testing']]],
  ['Production', [['projects', 'Projects', LuFolderKanban], ['-sops', 'SOPs', LuBookOpen]]],
  ['Ads', [['-vault', 'Ads Vault', LuVault], ['-boards', 'Ad Boards', LuLayoutGrid], ['-creators', 'Creators', LuVideo]]],
  ['Dev', [['-status', 'Site Status', LuGlobe], ['workflows', 'Workflows', LuWorkflow], ['-integrations', 'Integrations', LuPlug], ['-map', 'System map', LuNetwork]]],
]

export default function OpsApp({ start = 'clients' }){
  const [view, setView] = React.useState(start)
  const [clients, setClients] = React.useState(seedClients)
  const [clientId, setClientId] = React.useState(null)
  const [msg, setMsg] = React.useState('')
  const t = React.useRef(0)
  const toast = text => { setMsg(text); clearTimeout(t.current); t.current = setTimeout(() => setMsg(''), 2200) }
  const open = id => { setClientId(id); setView('client') }
  const client = clients.find(c => c.id === clientId)

  return (
    <div className="flex min-h-screen bg-[#030712] font-[Inter] text-slate-300 antialiased">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-white/[0.06] bg-[#050a17] px-3 py-4">
        <div className="mb-4 flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: `linear-gradient(135deg, ${PINK}, #7c3aed)` }}><LuZap className="h-4 w-4" /></span>
          <span className="flex-1 leading-tight"><span className="flex items-center gap-1.5 text-sm font-bold text-white">Ops <span className="rounded bg-fuchsia-500/15 px-1 text-[9px] font-bold tracking-wide text-fuchsia-400">BETA</span></span><span className="text-[10px] text-slate-500">Client Tracker</span></span>
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 text-slate-400"><LuMoon className="h-3 w-3" /></span>
        </div>
        <button type="button" onClick={() => toast('Search is not part of the demo')} className="mb-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5 text-xs text-slate-500"><LuSearch className="h-3.5 w-3.5" />Search<kbd className="ml-auto rounded border border-white/10 px-1 text-[9px]">Ctrl K</kbd></button>
        <nav className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
          {NAV.map(([group, items]) => (
            <div key={group || 'top'} className="mb-3">
              {group && <p className="mb-1 px-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-600">{group}</p>}
              {items.map(([id, l, Icon, badge]) => {
                const on = view === id || (id === 'clients' && view === 'client')
                return (
                  <button key={id} type="button" onClick={() => (id[0] === '-' ? toast(`${l} is not part of the demo`) : setView(id))} className={cx('mb-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-xs font-medium', on ? 'bg-white/[0.07] text-white' : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200')}>
                    <Icon className={cx('h-4 w-4', on && 'text-fuchsia-400')} />{l}
                    {badge && <span className="ml-auto rounded border border-amber-500/30 px-1 text-[9px] font-semibold uppercase text-amber-400">{badge}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>
        <div className="space-y-0.5 border-t border-white/[0.06] pt-2 text-xs text-slate-400">
          <button type="button" className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.03]"><LuPanelLeftClose className="h-4 w-4" />Collapse</button>
          <button type="button" onClick={() => setView('overview')} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.03]"><LuActivity className="h-4 w-4" />Activity</button>
          <div className="mt-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 text-[10px] font-bold text-white">OP</span><span className="flex-1 leading-tight"><span className="block text-xs font-semibold text-slate-200">Ops Admin</span><span className="text-[10px] text-slate-500">Demo data only</span></span><LuLogOut className="h-3.5 w-3.5 text-slate-500" /></div>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        {view === 'overview' && <Overview clients={clients} open={open} go={setView} />}
        {view === 'clients' && <Clients clients={clients} setClients={setClients} open={open} toast={toast} />}
        {view === 'client' && client && <ClientPage key={client.id} c={client} back={() => setView('clients')} setClients={setClients} toast={toast} />}
        {view === 'workflows' && <Workflows toast={toast} />}
        {view === 'projects' && <Projects toast={toast} />}
      </main>
      <Toast text={msg} />
    </div>
  )
}
