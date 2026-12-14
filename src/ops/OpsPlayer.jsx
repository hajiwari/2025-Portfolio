import React from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { LuLock, LuX, LuExternalLink } from 'react-icons/lu'
import FunnelFrame from '../funnels/FunnelFrame'
import OpsApp from './OpsApp'

// The rebuilt ops dashboard in a browser-window modal. It renders at desktop
// width inside an iframe and scales down to fit smaller screens.
export default function OpsPlayer({ onClose }){
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    const bar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${bar}px`
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.body.style.paddingRight = ''; document.removeEventListener('keydown', onKey) }
  }, [onClose])

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} onClick={onClose}
      className="fixed inset-0 z-[999998] flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-5">
      <motion.div role="dialog" aria-modal="true" aria-label="Ops dashboard rebuild" onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
        className="w-full max-w-[90rem] overflow-hidden rounded-2xl bg-[#0a0e16] shadow-2xl ring-1 ring-white/10">
        <div className="flex items-center gap-3 bg-[#1b1714] px-3 py-2">
          <span className="hidden gap-1.5 sm:flex">{['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</span>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1 text-xs text-text-cream/60"><LuLock className="h-3 w-3 shrink-0" /><span className="truncate">ops.example/app · rebuilt with sample data · drag cards, open a client, send a test run</span></div>
          <a href="/?app=ops" target="_blank" rel="noopener noreferrer" aria-label="Open as a full page" title="Open as a full page" className="text-text-cream/50 hover:text-text-cream"><LuExternalLink className="h-4 w-4" /></a>
          <button type="button" onClick={onClose} aria-label="Close" className="text-text-cream/50 hover:text-text-cream"><LuX className="h-4 w-4" /></button>
        </div>
        <FunnelFrame width={1440} height="calc(100vh - 6rem)"><OpsApp /></FunnelFrame>
      </motion.div>
    </motion.div>,
    document.body
  )
}
