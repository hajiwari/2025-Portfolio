import React from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { LuMonitor, LuSmartphone, LuRotateCcw, LuLock, LuX, LuExternalLink, LuLoaderCircle } from 'react-icons/lu'
import FunnelFrame from './FunnelFrame'
import { FUNNELS, fakeDomain } from './index'

// Loads a funnel's page module once and caches it.
const cache = {}
export function useFunnelModule(f){
  const [mod, setMod] = React.useState(() => cache[f.id] || null)
  React.useEffect(() => {
    let live = true
    if (cache[f.id]) { setMod(cache[f.id]); return }
    setMod(null)
    f.load().then(m => { cache[f.id] = m.default; if (live) setMod(m.default) })
    return () => { live = false }
  }, [f])
  return mod
}

// Browser-window style player: page steps, desktop/phone switch, restart,
// open as a full page, and a strip to jump between funnels.
export default function FunnelPlayer({ funnel: start, onClose }){
  const [funnel, setFunnel] = React.useState(start)
  const [page, setPage] = React.useState(start.pages[0].id)
  const [mobile, setMobile] = React.useState(() => window.innerWidth < 640)
  const [run, setRun] = React.useState(0)
  const mod = useFunnelModule(funnel)
  const Page = mod?.[page]
  const pg = funnel.pages.find(p => p.id === page)
  const pick = f => { setFunnel(f); setPage(f.pages[0].id); setRun(r => r + 1) }

  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    const bar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${bar}px`
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.body.style.paddingRight = ''; document.removeEventListener('keydown', onKey) }
  }, [onClose])

  const go = id => { if (mod?.[id]) setPage(id) }
  const key = `${funnel.id}-${page}-${run}-${mobile}`
  const height = 'calc(100vh - 12.5rem)'
  const tab = on => `shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${on ? 'bg-brown-400 text-darker-bg' : 'text-text-brown hover:bg-brown-400/10 dark:text-text-cream/80'}`

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} onClick={onClose}
      className="fixed inset-0 z-[999998] flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5">
      <motion.div role="dialog" aria-modal="true" aria-label={`${funnel.niche} funnel rebuild`}
        initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-7xl overflow-hidden rounded-2xl surface shadow-2xl ring-1 ring-text-brown/15 dark:ring-text-cream/15">

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-text-brown/10 px-4 py-2.5 dark:border-text-cream/10">
          <div className="mr-auto min-w-0">
            <p className="truncate text-sm font-heading font-bold text-text-brown dark:text-text-cream">{funnel.niche} <span className="font-normal text-text-gray dark:text-text-cream/60">· {funnel.kind}</span></p>
            <p className="text-[11px] text-text-gray dark:text-text-cream/55">Rebuilt from scratch, no client branding · sample photos · click through it</p>
          </div>
          {funnel.pages.length > 1 && (
            <div className="flex gap-1" role="tablist" aria-label="Funnel step">
              {funnel.pages.map((p, i) => <button key={p.id} type="button" role="tab" aria-selected={p.id === page} onClick={() => setPage(p.id)} className={tab(p.id === page)}>{i + 1}. {p.label}</button>)}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 bg-[#e9e4dc] px-3 py-2 dark:bg-[#1b1714]">
          <span className="hidden gap-1.5 sm:flex">{['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</span>
          <button type="button" onClick={() => setRun(r => r + 1)} aria-label="Restart this page" title="Restart" className="text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream"><LuRotateCcw className="h-3.5 w-3.5" /></button>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white/80 px-3 py-1 text-xs text-text-gray dark:bg-white/10 dark:text-text-cream/60">
            <LuLock className="h-3 w-3 shrink-0" /><span className="truncate">{fakeDomain(funnel)}/{pg.path}</span>
          </div>
          <div className="flex rounded-lg bg-white/60 p-0.5 dark:bg-white/10">
            {[[false, LuMonitor, 'Desktop'], [true, LuSmartphone, 'Phone']].map(([m, Icon, l]) => (
              <button key={l} type="button" onClick={() => setMobile(m)} aria-label={`${l} view`} aria-pressed={mobile === m} title={l} className={`rounded-md p-1.5 ${mobile === m ? 'bg-white text-text-brown shadow dark:bg-text-cream/20 dark:text-text-cream' : 'text-text-brown/50 dark:text-text-cream/50'}`}><Icon className="h-3.5 w-3.5" /></button>
            ))}
          </div>
          <a href={`/?f=${funnel.id}&p=${page}`} target="_blank" rel="noopener noreferrer" aria-label="Open as a full page" title="Open as a full page" className="text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream"><LuExternalLink className="h-4 w-4" /></a>
          <button type="button" onClick={onClose} aria-label="Close" className="text-text-brown/60 hover:text-text-brown dark:text-text-cream/50 dark:hover:text-text-cream"><LuX className="h-4 w-4" /></button>
        </div>

        <div className={mobile ? 'bg-[#d9d2c7] py-4 dark:bg-[#120f0d]' : 'bg-white'}>
          {!Page ? (
            <div className="flex items-center justify-center text-text-gray" style={{ height }}><LuLoaderCircle className="h-6 w-6 animate-spin" /></div>
          ) : mobile ? (
            <div className="mx-auto w-[calc(100%-1.5rem)] max-w-[402px] overflow-hidden rounded-[2rem] border-[6px] border-slate-900 shadow-2xl">
              <FunnelFrame key={`m-${funnel.id}`} width={390} height={`calc(${height} - 2.5rem)`} resetKey={key}><Page key={key} go={go} /></FunnelFrame>
            </div>
          ) : (
            <FunnelFrame key={`d-${funnel.id}`} width={1280} height={height} resetKey={key}><Page key={key} go={go} /></FunnelFrame>
          )}
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-t border-text-brown/10 px-3 py-2 [scrollbar-width:none] dark:border-text-cream/10 [&::-webkit-scrollbar]:hidden">
          {FUNNELS.map(f => <button key={f.id} type="button" onClick={() => pick(f)} className={tab(f.id === funnel.id)}>{f.niche}{FUNNELS.filter(x => x.niche === f.niche).length > 1 ? ` ${FUNNELS.filter(x => x.niche === f.niche).indexOf(f) + 1}` : ''}</button>)}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}
