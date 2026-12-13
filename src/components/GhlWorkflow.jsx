import React from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  LuClipboardList, LuUserPlus, LuTag, LuBellRing, LuMail, LuMessageSquareText, LuClock,
  LuBraces, LuCircleDollarSign, LuRss, LuCodeXml, LuWaypoints, LuCalendarCheck, LuCreditCard,
  LuListPlus, LuFileText, LuCalendarClock, LuSplit, LuCheck, LuEllipsis,
  LuChartColumn, LuCopy, LuTrash2, LuPlus, LuUsers, LuRotateCcw,
} from 'react-icons/lu'
import { toolsByName } from '../data/tools'

// A GoHighLevel workflow builder, rebuilt in React: light grid canvas, trigger
// card, action cards with tinted icon squares, "+" connectors, If/Else branches
// with purple headers and END pills. The workflow builds, then one contact runs
// through it while the canvas follows along.

const types = {
  form:        { Icon: LuClipboardList,   fg: '#16a34a', bg: '#dcfce7' },
  contact:     { Icon: LuUserPlus,        fg: '#2563eb', bg: '#dbeafe' },
  tag:         { Icon: LuTag,             fg: '#2563eb', bg: '#dbeafe' },
  notify:      { Icon: LuBellRing,        fg: '#15803d', bg: '#dcfce7' },
  email:       { Icon: LuMail,            fg: '#15803d', bg: '#dcfce7' },
  sms:         { Icon: LuMessageSquareText, fg: '#b45309', bg: '#fef3c7' },
  wait:        { Icon: LuClock,           fg: '#7c3aed', bg: '#ede9fe' },
  condition:   { Icon: LuBraces,          fg: '#2563eb', bg: '#eff6ff' },
  opportunity: { Icon: LuCircleDollarSign, fg: '#2563eb', bg: '#dbeafe' },
  webhook:     { Icon: LuRss,             fg: '#2563eb', bg: '#eff6ff' },
  code:        { Icon: LuCodeXml,         fg: '#7c3aed', bg: '#ede9fe' },
  goto:        { Icon: LuWaypoints,       fg: '#7c3aed', bg: '#ede9fe' },
  calendar:    { Icon: LuCalendarCheck,   fg: '#16a34a', bg: '#dcfce7' },
  payment:     { Icon: LuCreditCard,      fg: '#4f46e5', bg: '#e0e7ff' },
  workflow:    { Icon: LuListPlus,        fg: '#7c3aed', bg: '#ede9fe' },
  doc:         { Icon: LuFileText,        fg: '#2563eb', bg: '#dbeafe' },
  schedule:    { Icon: LuCalendarClock,   fg: '#16a34a', bg: '#dcfce7' },
  sheets:      { logo: 'Google Sheets',   bg: '#e8f5e9' },
  slack:       { logo: 'Slack',           bg: '#f3ecfb' },
}

const BUILD_MS = 85
const RUN_MS = 640
const CARD = 'w-[200px] sm:w-[214px]'

function TypeIcon({ type, size = 'h-6 w-6' }){
  const t = types[type] || types.webhook
  const logo = t.logo && toolsByName[t.logo]?.icon
  return (
    <span className={`${size} shrink-0 rounded-md flex items-center justify-center`} style={{ background: t.bg }}>
      {logo
        ? <img src={logo} alt="" className="h-3.5 w-3.5 object-contain" />
        : <t.Icon className="h-3.5 w-3.5" style={{ color: t.fg }} strokeWidth={2.2} />}
    </span>
  )
}

function DoneBadge({ on }){
  return (
    <AnimatePresence>
      {on && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 24 }}
          className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-green-500 text-white ring-2 ring-white"
        >
          <LuCheck className="h-3 w-3" strokeWidth={3.2} />
        </motion.span>
      )}
    </AnimatePresence>
  )
}

const stateRing = (state) =>
  state === 'active' ? 'border-blue-500 ring-[3px] ring-blue-500/20'
  : state === 'done' ? 'border-green-500/70'
  : 'border-[#e4e7ec]'

function Appear({ shown, k, children, className = '', dim = false }){
  return (
    <motion.div
      data-k={k}
      initial={false}
      animate={shown ? { opacity: dim ? 0.4 : 1, y: 0, scale: 1 } : { opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function ActionCard({ node, k, shown, state }){
  return (
    <Appear shown={shown} k={k} dim={state === 'skipped'} className={`relative ${CARD}`}>
      <div className={`flex h-10 items-center gap-2.5 rounded-md border bg-white px-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-[border-color,box-shadow] duration-300 ${stateRing(state)}`}>
        <TypeIcon type={node.type} />
        <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium text-[#344054]">{node.title}</span>
        <LuEllipsis className="h-3.5 w-3.5 shrink-0 text-[#98a2b3]" />
      </div>
      <DoneBadge on={state === 'done'} />
    </Appear>
  )
}

function TriggerCard({ trigger, k, shown, state }){
  return (
    <div className="flex items-start gap-3">
      <Appear shown={shown} k={k} className={`relative ${CARD}`}>
        <div className={`rounded-md border bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-[border-color,box-shadow] duration-300 ${stateRing(state)}`}>
          <div className="flex items-center gap-2.5 border-b border-[#eaecf0] px-2.5 py-2">
            <TypeIcon type={trigger.type} size="h-7 w-7" />
            <div className="min-w-0">
              <p className="truncate text-[11.5px] font-semibold text-[#16a34a]">{trigger.title}</p>
              <p className="truncate text-[10.5px] text-[#667085]">{trigger.sub}</p>
            </div>
          </div>
          {trigger.filters?.length > 0 && (
            <div className="space-y-0.5 px-2.5 py-1.5 text-[10.5px] text-[#475467]">
              {trigger.filters.map(f => <p key={f} className="truncate">{f}</p>)}
            </div>
          )}
          <div className="flex items-center gap-2 px-2.5 py-1.5 text-[#98a2b3]">
            <LuCopy className="h-3 w-3" /><LuTrash2 className="h-3 w-3" />
            <span className="ml-auto flex items-center gap-1 text-[10.5px] font-semibold text-[#2563eb]"><LuChartColumn className="h-3 w-3" />Stats</span>
          </div>
        </div>
        <DoneBadge on={state === 'done'} />
      </Appear>
      <Appear shown={shown} k={`${k}-add`} className="hidden sm:block mt-5">
        <div className="flex h-9 w-[124px] items-center gap-2 rounded-md border border-dashed border-[#84adff] bg-[#eff4ff] px-2 text-[10.5px] font-semibold text-[#2563eb]">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-white"><LuPlus className="h-3 w-3" /></span>
          Add new trigger
        </div>
      </Appear>
    </div>
  )
}

// Vertical line with the builder's "+" button; fills green once the contact
// has passed through, and shows the waiting-contact pill above the active node.
function Connector({ shown, filled, waiting, h = 'h-8' }){
  return (
    <motion.div initial={false} animate={{ opacity: shown ? 1 : 0 }} transition={{ duration: 0.2 }} className={`relative ${h} w-px bg-[#d0d5dd]`}>
      <motion.div
        className="absolute inset-x-0 top-0 bg-green-500"
        initial={false}
        animate={{ height: filled ? '100%' : '0%' }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
      <span className="absolute left-1/2 top-1/2 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d0d5dd] bg-white text-[#667085]">
        <LuPlus className="h-2.5 w-2.5" />
      </span>
      <AnimatePresence>
        {waiting && (
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded bg-[#dbeafe] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#2563eb] whitespace-nowrap"
          >
            <LuUsers className="h-2.5 w-2.5" />1
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function End({ shown, k, state }){
  return (
    <Appear shown={shown} k={k} dim={state === 'skipped'}>
      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold tracking-wide transition-colors duration-300 ${state === 'done' ? 'bg-green-100 text-green-700' : 'bg-[#e4e7ec] text-[#667085]'}`}>END</span>
    </Appear>
  )
}

function BranchHeader({ b, k, shown, state }){
  return (
    <Appear shown={shown} k={k} dim={state === 'skipped'} className="relative w-[156px] sm:w-[190px]">
      <div className={`rounded-md border border-b-[3px] bg-white px-2 py-1.5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.05)] ${state === 'active' ? 'border-blue-500 border-b-[#7c3aed]' : 'border-[#e4e7ec] border-b-[#8b5cf6]'}`}>
        <p className="flex items-center justify-center gap-1 text-[11px] font-semibold text-[#7c3aed]"><LuSplit className="h-3 w-3 rotate-90" />{b.name}</p>
        <p className="mt-0.5 truncate text-[9.5px] text-[#667085]">{b.rule}</p>
      </div>
      <DoneBadge on={state === 'done'} />
    </Appear>
  )
}

// ---------------------------------------------------------------------------

function useTimeline(automation){
  // Flatten the workflow into keys in the order they are drawn, and the path
  // the demo contact takes.
  return React.useMemo(() => {
    const build = ['trigger']
    const run = ['trigger']
    automation.steps.forEach((_, i) => { build.push(`s${i}`); run.push(`s${i}`) })
    const br = automation.branch
    if (br) {
      build.push('cond'); run.push('cond')
      const cols = br.branches.map(b => b.steps.concat(automation.tail || []))
      const rows = Math.max(...cols.map(c => c.length))
      br.branches.forEach((_, j) => build.push(`b${j}`))
      for (let r = 0; r < rows; r++) cols.forEach((c, j) => { if (r < c.length) build.push(`b${j}s${r}`) })
      br.branches.forEach((_, j) => build.push(`b${j}end`))
      run.push(`b${br.run}`)
      cols[br.run].forEach((_, r) => run.push(`b${br.run}s${r}`))
      run.push(`b${br.run}end`)
      return { build, run, cols }
    }
    build.push('end'); run.push('end')
    return { build, run, cols: [] }
  }, [automation])
}

export default function GhlWorkflow({ automation }){
  const reduce = useReducedMotion()
  const { build, run, cols } = useTimeline(automation)
  const [phase, setPhase] = React.useState(reduce ? 'done' : 'build')
  const [t, setT] = React.useState(0)
  const scroller = React.useRef(null)

  React.useEffect(() => {
    if (phase === 'done') return
    let id
    if (phase === 'build') {
      id = t < build.length
        ? setTimeout(() => setT(x => x + 1), BUILD_MS)
        : setTimeout(() => { setPhase('run'); setT(0) }, 650)
    } else {
      id = t < run.length
        ? setTimeout(() => setT(x => x + 1), RUN_MS)
        : setTimeout(() => setPhase('done'), 200)
    }
    return () => clearTimeout(id)
  }, [phase, t, build.length, run.length])

  // Keep the running step in view, the way you pan the GHL canvas.
  React.useEffect(() => {
    const box = scroller.current
    if (!box) return
    if (phase === 'build' && t === 0) { box.scrollTo({ top: 0 }); return }
    if (phase !== 'run') return
    const el = box.querySelector(`[data-k="${run[Math.min(t, run.length - 1)]}"]`)
    if (!el) return
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
    box.scrollTo({ top: Math.max(0, top - box.clientHeight * 0.42), behavior: 'smooth' })
  }, [phase, t, run])

  const shown = (k) => phase !== 'build' || build.indexOf(k) < t
  const condPassed = run.indexOf('cond') > -1 && (phase === 'done' || (phase === 'run' && run.indexOf('cond') < t))
  const state = (k) => {
    if (phase === 'build') return 'idle'
    const i = run.indexOf(k)
    if (i === -1) return condPassed ? 'skipped' : 'idle'
    if (phase === 'done' || i < t) return 'done'
    return i === t ? 'active' : 'idle'
  }
  const filledTo = (k) => state(k) === 'done' || state(k) === 'active'
  const replay = () => { setPhase('build'); setT(0) }
  const br = automation.branch

  return (
    <div className="overflow-hidden rounded-xl border border-[#e4e7ec] bg-white text-left shadow-sm">
      {/* Canvas */}
      <div className="relative">
        <div
          ref={scroller}
          className="ghl-canvas h-[min(56vh,470px)] overflow-y-auto overflow-x-hidden"
          style={{
            backgroundColor: '#f6f7f9',
            backgroundImage: 'linear-gradient(rgba(16,24,40,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(16,24,40,0.045) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="flex flex-col items-center px-3 pb-20 pt-6">
            <TriggerCard trigger={automation.trigger} k="trigger" shown={shown('trigger')} state={state('trigger')} />

            {automation.steps.map((s, i) => (
              <React.Fragment key={i}>
                <Connector shown={shown(`s${i}`)} filled={filledTo(`s${i}`)} waiting={phase === 'run' && state(`s${i}`) === 'active'} />
                <ActionCard node={s} k={`s${i}`} shown={shown(`s${i}`)} state={state(`s${i}`)} />
              </React.Fragment>
            ))}

            {br ? (
              <>
                <Connector shown={shown('cond')} filled={filledTo('cond')} waiting={phase === 'run' && state('cond') === 'active'} />
                <ActionCard node={{ type: 'condition', title: br.title }} k="cond" shown={shown('cond')} state={state('cond')} />
                {/* split */}
                <motion.div initial={false} animate={{ opacity: shown('b0') ? 1 : 0 }} className="relative h-5 w-px bg-[#d0d5dd]" />
                <div className="relative flex gap-4 sm:gap-8">
                  <motion.span initial={false} animate={{ opacity: shown('b0') ? 1 : 0 }} className="absolute top-0 h-px bg-[#d0d5dd]" style={{ left: `calc(100% / ${br.branches.length * 2})`, right: `calc(100% / ${br.branches.length * 2})` }} />
                  {br.branches.map((b, j) => (
                    <div key={b.name} className="flex flex-col items-center">
                      <motion.div initial={false} animate={{ opacity: shown(`b${j}`) ? 1 : 0 }} className="h-4 w-px bg-[#d0d5dd]" />
                      <BranchHeader b={b} k={`b${j}`} shown={shown(`b${j}`)} state={state(`b${j}`)} />
                      {cols[j].map((s, r) => {
                        const k = `b${j}s${r}`
                        return (
                          <React.Fragment key={k}>
                            <Connector shown={shown(k)} filled={filledTo(k)} waiting={phase === 'run' && state(k) === 'active'} h="h-7" />
                            <div className="w-[156px] sm:w-[190px] [&>div]:!w-full"><ActionCard node={s} k={k} shown={shown(k)} state={state(k)} /></div>
                          </React.Fragment>
                        )
                      })}
                      <Connector shown={shown(`b${j}end`)} filled={filledTo(`b${j}end`)} h="h-6" />
                      <End shown={shown(`b${j}end`)} k={`b${j}end`} state={state(`b${j}end`)} />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <Connector shown={shown('end')} filled={filledTo('end')} h="h-6" />
                <End shown={shown('end')} k="end" state={state('end')} />
              </>
            )}
          </div>
        </div>

        {/* status */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <AnimatePresence mode="wait">
            {phase === 'done' ? (
              <motion.span key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 rounded-md bg-green-600 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow">
                <LuCheck className="h-3.5 w-3.5" strokeWidth={3} /> Execution complete
              </motion.span>
            ) : (
              <motion.span key={phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#344054] shadow ring-1 ring-[#e4e7ec]">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" /></span>
                {phase === 'build' ? 'Building workflow…' : 'Running test contact…'}
              </motion.span>
            )}
          </AnimatePresence>
          {phase === 'done' && (
            <button type="button" onClick={replay} className="flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#2563eb] shadow ring-1 ring-[#e4e7ec] hover:bg-[#eff4ff]">
              <LuRotateCcw className="h-3 w-3" /> Replay
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
