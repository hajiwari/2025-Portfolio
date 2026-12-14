import React from 'react'
import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import { toolsByName } from '../data/tools'
import { FUNNELS } from '../funnels'

const FunnelPlayer = React.lazy(() => import('../funnels/FunnelPlayer'))
const OpsPlayer = React.lazy(() => import('../ops/OpsPlayer'))

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

// Real screens: GoHighLevel workflows, Zapier zaps, brandless funnel rebuilds and
// the ops dashboard. Client names, contacts, revenue and agency branding are
// blurred or cropped out before the images were exported.
const S = '/projects/systems/'
const A = '/projects/ads/'

const ghl = {
  title: 'GoHighLevel workflows',
  strip: true,
  images: [
    S + 'ghl-new-lead-1.webp', S + 'ghl-new-lead-2.webp', S + 'ghl-new-lead-3.webp',
    S + 'ghl-sheets-close-1.webp', S + 'ghl-sheets-close-2.webp', S + 'ghl-dashboard-ping.webp',
    S + 'ghl-nurture.webp',
  ],
}
const zaps = { title: 'Zapier zaps', strip: true, images: [S + 'zap-booked-call.webp', S + 'zap-ad-script.webp'] }
// Client funnels are rebuilt natively (src/funnels): no live client pages or
// screenshots of them are shown. Thumbnails are shots of the rebuilds.
const funnels = FUNNELS.map(f => ({ ...f, src: f.thumb }))

const galleries = [
  {
    title: 'Lead-magnet statics',
    blurb: 'Meta static ads for a fashion-finance consultancy’s lead magnets: audits, buy-plan calculators and a free ebook, each feeding the GHL lead flow.',
    cardHeightRem: 13,
    strip: 'fit',
    images: Array.from({ length: 12 }, (_, i) => `${A}wwg-${String(i + 1).padStart(2, '0')}.webp`),
  },
  {
    title: 'Home-service statics',
    blurb: 'Scroll-stopping statics for local service clients: pools, pest control, windows, restoration, junk removal and pet care.',
    cardHeightRem: 13,
    strip: 'fit',
    images: [
      'pools-paper', 'pest-trial', 'restore-undo', 'junk-gameday', 'window-view', 'dog-stoneage',
      'pools-view', 'pest-sign', 'restore-fire', 'junk-city', 'dog-court',
    ].map(n => `${A}static-${n}.webp`),
  },
  {
    title: 'Ad posters',
    blurb: 'Earlier poster designs for roofing, auto detailing, moving and window replacement offers.',
    cardHeightRem: 13,
    strip: 'fit',
    images: Array.from({ length: 9 }, (_, i) => `${A}poster-${i + 1}.webp`),
  },
]

const sideBuilds = [
  { kicker: 'Storefront', name: 'Studio V', text: 'Fashion storefront with cart and product pages', href: 'https://studio-v-omega.vercel.app/' },
  { kicker: 'E-commerce', name: 'Figuro', text: 'Collectibles shop with a custom loader', href: 'https://figuroshop.vercel.app/' },
  { kicker: 'Platform', name: 'Evolve', text: 'Learning platform landing experience', href: 'https://evolve-project.vercel.app/' },
  { kicker: 'AI app', name: 'ARTIFICI', text: 'AI chat app with saved conversations', href: 'https://ai-chatbot-beta-jade.vercel.app/' },
]

const ease = [0.22, 1, 0.36, 1]
const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

const T = 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'

function IconTiles({ names }){
  return (
    <div className="flex -space-x-1.5">
      {names.map(n => (
        <span key={n} title={n} className="flex h-10 w-10 items-center justify-center rounded-xl surface ring-1 ring-text-brown/10 dark:ring-text-cream/15 shadow-sm">
          <img src={toolsByName[n]?.icon} alt={n} className={`h-5 w-5 object-contain ${toolsByName[n]?.invert ? 'dark:invert' : ''}`} />
        </span>
      ))}
    </div>
  )
}

// One bento tile. The whole card opens the lightbox for its gallery; the
// preview passed as children animates on hover through the `group` class.
function BentoCard({ id, className = '', icons, title, text, gallery, onOpen, onActivate, countLabel, children, index = 0, narrow = false }){
  const clickable = !!(gallery || onActivate)
  const open = () => (onActivate ? onActivate() : gallery && onOpen(gallery, 0))
  return (
    <motion.article
      id={id}
      {...reveal}
      transition={{ duration: 0.5, ease, delay: index * 0.05 }}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={open}
      onKeyDown={e => { if (clickable && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open() } }}
      aria-label={clickable ? `Open ${title}` : undefined}
      className={`group relative scroll-mt-28 overflow-hidden rounded-3xl surface ring-1 ring-text-brown/10 dark:ring-text-cream/10 p-6 ${gallery ? 'cursor-zoom-in' : onActivate ? 'cursor-pointer' : ''} hover:shadow-2xl hover:ring-brown-400/40 ${T} ${className}`}
    >
      <IconTiles names={icons} />
      <h3 className="mt-4 text-xl font-heading font-semibold text-text-brown dark:text-text-cream">{title}</h3>
      <p className={`mt-1.5 text-sm leading-relaxed text-text-gray dark:text-text-cream/70 ${narrow ? 'max-w-sm md:max-w-[17rem]' : 'max-w-sm'}`}>{text}</p>
      {(gallery || countLabel) && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brown-400">
          {countLabel || `${gallery.images.length} screens`}
          <span className={`inline-block ${T} group-hover:translate-x-1`}>→</span>
        </p>
      )}
      {children}
    </motion.article>
  )
}

// A screenshot in a small browser frame.
function Frame({ src, className = '', imgClass = '' }){
  return (
    <div className={`overflow-hidden rounded-xl bg-white ring-1 ring-black/10 shadow-xl ${className}`}>
      <div className="flex h-5 items-center gap-1 border-b border-black/5 bg-[#f6f7f9] px-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" /><span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" /><span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
      </div>
      <img src={src} alt="" loading="lazy" decoding="async" draggable={false} className={`w-full object-cover object-top ${imgClass}`} />
    </div>
  )
}

// Two windows stacked on the right; on hover they pull apart and the
// screenshots scroll down.
function StackPreview({ back, front }){
  return (
    <div className="pointer-events-none relative mt-6 h-56 md:absolute md:inset-y-6 md:right-6 md:mt-0 md:h-auto md:w-[52%]">
      <Frame src={back} className={`absolute right-[14%] top-0 w-[70%] rotate-[-2deg] ${T} group-hover:-translate-x-6 group-hover:-translate-y-1 group-hover:rotate-[-5deg]`}
        imgClass={`h-44 md:h-52 ${T} duration-[2000ms] group-hover:object-bottom`} />
      <Frame src={front} className={`absolute bottom-0 right-0 w-[64%] rotate-[2deg] ${T} group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-[4deg]`}
        imgClass={`h-40 md:h-48 ${T} duration-[2400ms] group-hover:object-bottom`} />
    </div>
  )
}

// A tall screenshot that scrolls to its bottom on hover.
function PanPreview({ src }){
  return (
    <div className={`pointer-events-none mt-5 ${T} group-hover:-translate-y-1`}>
      <Frame src={src} imgClass={`h-56 ${T} duration-[2600ms] group-hover:object-bottom`} />
    </div>
  )
}

// Wide screens overlapping in a row; on hover they fan out.
function SpreadPreview({ images }){
  const [a, b, c] = images
  return (
    <div className="pointer-events-none relative mt-6 h-52 md:h-72">
      <Frame src={a} className={`absolute left-1/2 top-6 w-[52%] -translate-x-[95%] -rotate-3 ${T} group-hover:-translate-x-[110%] group-hover:-rotate-6`} imgClass="h-36 md:h-52" />
      <Frame src={c} className={`absolute left-1/2 top-6 w-[52%] -translate-x-[5%] rotate-3 ${T} group-hover:translate-x-[10%] group-hover:rotate-6`} imgClass="h-36 md:h-52" />
      <Frame src={b} className={`absolute left-1/2 top-0 z-10 w-[56%] -translate-x-1/2 ${T} group-hover:-translate-y-3 group-hover:scale-[1.04]`} imgClass="h-40 md:h-60" />
    </div>
  )
}

// Funnel pages slide past in a loop (the marquee pauses while the pointer is
// over it). Hovering one tile scrolls that page down; clicking opens its card.
function FunnelCarousel({ pages, onPick }){
  const tile = (pg, i, copy) => (
    <li key={`${copy}-${i}`} className="w-60 shrink-0 sm:w-64">
      <div
        role="button"
        tabIndex={copy > 0 ? -1 : 0}
        aria-label={`Try the ${pg.niche} funnel rebuild`}
        onClick={e => { e.stopPropagation(); onPick(pg) }}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onPick(pg) } }}
        className={`group/tile relative block cursor-pointer rounded-2xl p-1.5 ${T} hover:-translate-y-1 hover:bg-brown-400/10`}
      >
        <Frame src={pg.src} imgClass={`h-72 duration-[4000ms] ease-in-out transition-[object-position] motion-reduce:transition-none group-hover/tile:object-bottom`} />
        {(
          <a
            href={`/?f=${pg.id}`}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy > 0 ? -1 : 0}
            onClick={e => e.stopPropagation()}
            aria-label={`Open the ${pg.niche} rebuild as a full page`}
            title="Open as a full page"
            className={`absolute right-3 top-8 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm text-white opacity-0 backdrop-blur-sm ${T} group-hover/tile:opacity-100 focus:opacity-100 hover:bg-brown-400 hover:text-darker-bg`}
          >
            <LuArrowUpRight className="h-4 w-4" />
          </a>
        )}
        <div className="mt-2 flex items-baseline justify-between gap-2 px-1 text-xs">
          <span className="truncate font-semibold text-text-brown dark:text-text-cream">{pg.niche}</span>
          <span className="shrink-0 text-text-gray dark:text-text-cream/55">{pg.kind}</span>
        </div>
      </div>
    </li>
  )
  const half = (copy) => (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={copy > 0}>
      {pages.map((pg, i) => tile(pg, i, copy))}
    </ul>
  )
  return (
    <div className="marquee relative -mx-6 mt-6 overflow-hidden px-0 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div className="marquee-track flex w-max py-2" style={{ '--marquee-duration': `${pages.length * 6}s` }}>
        {half(0)}
        {half(1)}
      </div>
    </div>
  )
}

// Continuous auto-scroll (same seamless technique as the tool marquee): one
// half repeats the images until it is wider than the column, the track holds
// two identical halves and slides by exactly one half. Pauses on hover so a
// piece can be clicked.
function Gallery({ gallery, onOpen, reverse }){
  const reps = Math.max(2, Math.ceil(10 / gallery.images.length))
  const half = Array.from({ length: reps }, () => gallery.images).flat()
  const h = gallery.cardHeightRem
  const renderHalf = (copy) => (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={copy > 0}>
      {half.map((src, i) => {
        const idx = i % gallery.images.length
        return (
          <li key={`${copy}-${i}`}>
            <button
              type="button"
              tabIndex={copy > 0 ? -1 : 0}
              onClick={() => onOpen(gallery, idx)}
              className="block overflow-hidden rounded-xl shadow-md cursor-zoom-in"
              style={{ height: `${h}rem` }}
              aria-label={`Open ${gallery.title} ${idx + 1}`}
            >
              <img src={src} alt="" className="h-full w-auto max-w-none" decoding="async" draggable={false} />
            </button>
          </li>
        )
      })}
    </ul>
  )
  return (
    <div className="marquee relative overflow-hidden py-1">
      <div
        className={`marquee-track flex w-max ${reverse ? 'marquee-reverse' : ''}`}
        style={{ '--marquee-duration': `${half.length * 4}s` }}
      >
        {renderHalf(0)}
        {renderHalf(1)}
      </div>
    </div>
  )
}

function SideBuilds(){
  return (
    <div className="mt-5 space-y-2.5">
      {sideBuilds.map(b => (
        <a
          key={b.name}
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group/row flex items-center gap-3 rounded-2xl border border-text-brown/10 dark:border-text-cream/10 px-3.5 py-2.5 hover:border-brown-400/50 hover:bg-brown-400/5 ${T}`}
        >
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-brown-400">{b.kicker}</p>
            <p className="truncate text-sm font-semibold text-text-brown dark:text-text-cream">{b.name}</p>
            <p className="truncate text-xs text-text-gray dark:text-text-cream/60">{b.text}</p>
          </div>
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-text-brown/20 dark:border-text-cream/20 text-text-brown dark:text-text-cream ${T} group-hover/row:rotate-45 group-hover/row:bg-brown-400 group-hover/row:text-darker-bg group-hover/row:border-brown-400`}>
            ↑
          </span>
        </a>
      ))}
    </div>
  )
}


// Window listing every funnel, opened by clicking the Client funnels card.
// Each row pans its page on hover; clicking one opens its detail card.
function FunnelList({ pages, onClose, onPick }){
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose() }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[999997] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="All client funnels"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease }}
        onClick={e => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl surface shadow-2xl ring-1 ring-text-brown/10 dark:ring-text-cream/10"
      >
        <div className="flex items-center justify-between gap-4 border-b border-text-brown/10 px-6 py-4 dark:border-text-cream/10">
          <div>
            <h3 className="text-lg font-heading font-bold text-text-brown dark:text-text-cream">Client funnels</h3>
            <p className="text-xs text-text-gray dark:text-text-cream/60">{pages.length} funnels across {new Set(pages.map(p => p.niche)).size} niches · rebuilt brandless · click one to try it</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-text-brown/15 text-text-brown hover:border-brown-400 hover:text-brown-400 dark:border-text-cream/15 dark:text-text-cream">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <ul className="grid gap-4 overflow-y-auto p-5 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((pg, i) => (
            <motion.li
              key={pg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease, delay: 0.04 * i }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onPick(pg)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(pg) } }}
                className={`group/item flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl ring-1 ring-text-brown/10 dark:ring-text-cream/10 hover:-translate-y-0.5 hover:shadow-xl hover:ring-brown-400/40 ${T}`}
              >
                <div className="relative h-40 overflow-hidden bg-white">
                  <img src={pg.src} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-[object-position] duration-[3500ms] ease-in-out group-hover/item:object-bottom motion-reduce:transition-none" />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold tracking-widest text-white">{pg.pages.length} {pg.pages.length > 1 ? 'PAGES' : 'PAGE'}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-heading font-bold text-text-brown dark:text-text-cream">{pg.niche}</p>
                    <p className="shrink-0 text-[11px] text-text-gray dark:text-text-cream/55">{pg.kind}</p>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-brown-400">{pg.tagline}</p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-text-gray dark:text-text-cream/60">Try it →</span>
                    {(
                      <a href={`/?f=${pg.id}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="inline-flex items-center gap-1 font-semibold text-brown-400 hover:underline">
                        Full page <LuArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>,
    document.body
  )
}


// One screen in the lightbox, shown large enough to read. If it is taller
// than the window it pans down by itself (pause at the top, glide, pause at
// the bottom); a short one just stays up for a beat. Either way it calls
// onDone when its turn is over. Hovering pauses; wheel or touch takes over
// for a moment. Reports 0..1 progress for the bar under the image.
const DWELL = 3800 // ms for a screen that fits
const HOLD_TOP = 900
const HOLD_BOTTOM = 1300

function AutoView({ src, alt, paused, onDone, onProgress }){
  const box = React.useRef(null)
  const [size, setSize] = React.useState(null) // display { w, h }
  const userUntil = React.useRef(0)

  const measure = React.useCallback((img) => {
    const nw = img.naturalWidth, nh = img.naturalHeight
    const w = Math.round(Math.min(window.innerWidth * 0.9, nw * 1.7, 1100))
    setSize({ w, h: Math.round((w * nh) / nw) })
  }, [])

  React.useEffect(() => {
    if (!size) return
    const el = box.current
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const dist = () => Math.max(0, el.scrollHeight - el.clientHeight)
    const glide = Math.max(2500, dist() / 0.09) // ms; ~90px per second
    const total = dist() > 8 && !reduce ? HOLD_TOP + glide + HOLD_BOTTOM : DWELL
    let elapsed = 0, last = performance.now(), raf = 0, finished = false
    el.scrollTop = 0
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = now - last; last = now
      if (paused.current || now < userUntil.current) return
      elapsed += dt
      if (dist() > 8 && !reduce) {
        const t = Math.min(1, Math.max(0, (elapsed - HOLD_TOP) / glide))
        el.scrollTop = dist() * (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
      }
      onProgress(Math.min(1, elapsed / total))
      if (elapsed >= total && !finished) { finished = true; onDone() }
    }
    raf = requestAnimationFrame(tick)
    const hold = () => { userUntil.current = performance.now() + 2500 }
    el.addEventListener('wheel', hold, { passive: true })
    el.addEventListener('touchstart', hold, { passive: true })
    return () => { cancelAnimationFrame(raf); el.removeEventListener('wheel', hold); el.removeEventListener('touchstart', hold) }
  }, [size, src, paused, onDone, onProgress])

  return (
    <div
      ref={box}
      onClick={e => e.stopPropagation()}
      className="max-h-[82vh] overflow-y-auto rounded-lg bg-white shadow-2xl [scrollbar-width:thin]"
      style={size ? { width: size.w } : { width: 'min(90vw, 900px)' }}
    >
      <img src={src} alt={alt} onLoad={e => measure(e.currentTarget)} className="block h-auto w-full" draggable={false} />
    </div>
  )
}

// Filmstrip lightbox: every screen in one row sliding right, each card
// panning down its own image (distance measured once it loads). Hover pauses.
function StripCard({ src, alt, fit }){
  if (fit) {
    return (
      <li className="h-[78vh] shrink-0 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-white/10">
        <img src={src} alt={alt} draggable={false} className="block h-full w-auto max-w-[90vw] object-contain" />
      </li>
    )
  }
  const box = React.useRef(null)
  const [pan, setPan] = React.useState(0)
  const measure = e => {
    const h = box.current?.clientHeight || 0
    setPan(Math.min(0, h - e.currentTarget.clientHeight))
  }
  return (
    <li ref={box} className="strip-card relative h-[78vh] w-[min(82vw,36rem)] shrink-0 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-white/10">
      <img src={src} alt={alt} onLoad={measure} draggable={false} className="block w-full" style={{ '--pan': `${pan}px`, '--pan-time': `${Math.max(8, -pan / 45)}s` }} />
    </li>
  )
}

function FilmStrip({ gallery, start = 0 }){
  const n = gallery.images.length
  const reps = Math.max(1, Math.ceil(4 / n))
  const order = Array.from({ length: n }, (_, i) => gallery.images[(start + i) % n])
  const half = Array.from({ length: reps }, () => order).flat()
  const row = copy => (
    <ul className="flex shrink-0 gap-5 pr-5" aria-hidden={copy > 0}>
      {half.map((src, i) => <StripCard key={`${copy}-${i}`} fit={gallery.strip === 'fit'} src={src} alt={copy ? '' : `${gallery.title} ${(i % n) + 1}`} />)}
    </ul>
  )
  return (
    <div className="marquee w-screen overflow-hidden py-2" style={{ maskImage: "none", WebkitMaskImage: "none" }} onClick={e => e.stopPropagation()}>
      <div className="marquee-track marquee-reverse flex w-max" style={{ '--marquee-duration': `${half.length * 9}s` }}>
        {row(0)}{row(1)}
      </div>
    </div>
  )
}

function Lightbox({ state, onClose, onStep }){
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose, onStep])

  const { gallery, index } = state
  const many = gallery.images.length > 1
  const paused = React.useRef(false)
  const [progress, setProgress] = React.useState(0)
  const [cycle, setCycle] = React.useState(0) // replays a single screen
  // Advance on its own; a lone screen simply plays again from the top.
  const done = React.useCallback(() => (many ? onStep(1) : setCycle(c => c + 1)), [many, onStep])
  const strip = !!gallery.strip
  const navBtn = 'absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors'

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/95 backdrop-blur-md"
      onClick={onClose}
    >
      {strip ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          <FilmStrip gallery={gallery} start={index} />
        </motion.div>
      ) : (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease }}
        onMouseEnter={() => { paused.current = true }}
        onMouseLeave={() => { paused.current = false }}
        className="relative"
      >
        <AutoView
          key={`${index}-${cycle}`}
          src={gallery.images[index]}
          alt={`${gallery.title} ${index + 1}`}
          paused={paused}
          onDone={done}
          onProgress={setProgress}
        />
        <div className="absolute inset-x-3 -bottom-3 h-1 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-brown-400" style={{ width: `${progress * 100}%` }} />
        </div>
      </motion.div>
      )}
      <button onClick={onClose} aria-label="Close preview" className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-white/90 hover:text-white">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      {strip && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
          {gallery.title} · {gallery.images.length} {gallery.strip === 'fit' ? 'designs' : 'screens'} · hover to pause
        </div>
      )}
      {many && !strip && (
        <>
          <button onClick={e => { e.stopPropagation(); onStep(-1) }} aria-label="Previous image" className={`${navBtn} left-4`}>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={e => { e.stopPropagation(); onStep(1) }} aria-label="Next image" className={`${navBtn} right-4`}>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
            {gallery.title} · {index + 1} / {gallery.images.length} · hover to pause
          </div>
        </>
      )}
    </motion.div>,
    document.body
  )
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export default function Projects(){
  const [preview, setPreview] = React.useState(null) // { gallery, index }
  const [funnel, setFunnel] = React.useState(null)
  const [funnelList, setFunnelList] = React.useState(false)
  const [ops, setOps] = React.useState(false)
  const closeOps = React.useCallback(() => setOps(false), [])
  const closeList = React.useCallback(() => setFunnelList(false), [])
  const pickFromList = React.useCallback(pg => { setFunnelList(false); setFunnel(pg) }, [])
  const closeFunnel = React.useCallback(() => setFunnel(null), [])

  const open = React.useCallback((gallery, index) => setPreview({ gallery, index }), [])
  const close = React.useCallback(() => setPreview(null), [])
  const step = React.useCallback((dir) => {
    setPreview(p => p && ({ ...p, index: (p.index + dir + p.gallery.images.length) % p.gallery.images.length }))
  }, [])

  return (
    <section id="projects" className="py-14 bg-white dark:bg-darker-bg projects-criss-cross overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="md:w-1/2 md:pr-14 md:text-right">
          <motion.h2 {...reveal} transition={{ duration: 0.5, ease }} className="text-2xl md:text-3xl font-heading font-bold tracking-wide text-text-brown dark:text-text-cream">
            PROJECTS
          </motion.h2>
          <p className="mt-1 text-sm text-text-gray dark:text-text-cream/60">Real builds, not mockups. Hover a card, click to open every screen.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:auto-rows-[minmax(20rem,auto)]">
          <BentoCard
            id="systems"
            className="md:col-span-2"
            icons={['GoHighLevel', 'Google Sheets', 'Close CRM']}
            title="GoHighLevel workflows"
            text="Lead intake, status routing, Sheets and Close sync, and a ten-week nurture, straight from the builder."
            gallery={ghl}
            onOpen={open}
            narrow
          >
            <StackPreview back={S + 'ghl-new-lead-2.webp'} front={S + 'ghl-sheets-close-1.webp'} />
          </BentoCard>

          <BentoCard
            icons={['Zapier', 'Close CRM']}
            title="Zapier zaps"
            text="Booked calls cleaned by AI and matched in Close; briefs turned into ad scripts."
            gallery={zaps}
            onOpen={open}
            index={1}
          >
            <PanPreview src={S + 'zap-booked-call.webp'} />
          </BentoCard>

          <BentoCard
            id="web"
            className="md:col-span-2"
            icons={['React', 'Slack', 'Vercel']}
            title="Ops dashboard"
            text="The in-house tracker I built, rebuilt here with sample data: client pipeline board, a page per client, workflow builder with live test runs, and internal projects."
            onActivate={() => setOps(true)}
            countLabel="Try the live rebuild"
            index={2}
          >
            <SpreadPreview images={[S + 'ops-client.webp', S + 'ops-board.webp', S + 'ops-workflows.webp']} />
          </BentoCard>

          <BentoCard icons={['React', 'Vercel']} title="Side builds" text="Storefronts and an AI app, shipped on my own." index={3}>
            <SideBuilds />
          </BentoCard>

          <BentoCard
            id="funnels"
            className="md:col-span-3"
            icons={['GoHighLevel', 'Meta Ads']}
            title="Client funnels"
            text="Client funnels rebuilt from scratch with no client branding and sample photos: quiz opt-ins, booking pages and long-form sales pages. Hover to scroll one, click to try it in a live preview."
            onActivate={() => setFunnelList(true)}
            countLabel={`See all ${funnels.length} funnels`}
            index={4}
          >
            <FunnelCarousel pages={funnels} onPick={setFunnel} />
          </BentoCard>

        </div>

        <div id="design" className="mt-14 scroll-mt-28 space-y-10">
          {galleries.map((g, i) => {
            const flip = i % 2 === 1
            return (
              <motion.div key={g.title} {...reveal} transition={{ duration: 0.5, ease }} className="grid gap-5 md:grid-cols-2 md:gap-x-24 md:items-center">
                <div className={flip ? 'md:order-2' : 'md:text-right'}>
                  <h3 className="text-lg md:text-xl font-heading font-semibold tracking-wide text-text-brown dark:text-text-cream">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-gray dark:text-text-cream/75">{g.blurb}</p>
                  <p className="mt-2 text-xs text-text-gray dark:text-text-cream/60">{g.images.length} pieces · click to enlarge</p>
                </div>
                <div className="min-w-0">
                  <Gallery gallery={g} onOpen={open} reverse={flip} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {funnelList && <FunnelList pages={funnels} onClose={closeList} onPick={pickFromList} />}
      {ops && <React.Suspense fallback={null}><OpsPlayer onClose={closeOps} /></React.Suspense>}
      {funnel && <React.Suspense fallback={null}><FunnelPlayer funnel={funnel} onClose={closeFunnel} /></React.Suspense>}
      {preview && <Lightbox state={preview} onClose={close} onStep={step} />}
    </section>
  )
}
