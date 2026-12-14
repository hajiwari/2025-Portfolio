import React from 'react'
import { motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import { toolsByName } from '../data/tools'
import FunnelTemplates, { templateCount, nicheCount } from './FunnelTemplates'

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

// Real screens: GoHighLevel workflows, Zapier zaps, live client funnels and
// the ops dashboard. Client names, contacts, revenue and agency branding are
// blurred or cropped out before the images were exported.
const S = '/projects/systems/'
const A = '/projects/ads/'

const ghl = {
  title: 'GoHighLevel workflows',
  images: [
    S + 'ghl-new-lead-1.webp', S + 'ghl-new-lead-2.webp', S + 'ghl-new-lead-3.webp',
    S + 'ghl-sheets-close-1.webp', S + 'ghl-sheets-close-2.webp', S + 'ghl-dashboard-ping.webp',
    S + 'ghl-nurture.webp',
  ],
}
const zaps = { title: 'Zapier zaps', images: [S + 'zap-booked-call.webp', S + 'zap-ad-script.webp'] }
const dashboard = {
  title: 'Ops dashboard',
  images: [S + 'dash-workflows.webp', S + 'dash-pipeline.webp', S + 'dash-client.webp'],
}
const F = '/projects/funnels/'
// Live client pages. Air Docs has no link on purpose: its domain names the agency.
const funnels = [
  {
    niche: 'Artificial turf', place: 'Phoenix, AZ', src: F + 'apex.webp', images: [F + 'apex.webp'],
    href: 'https://start.apexturfaz.com/landing/',
    tagline: 'Free-quote landing page',
    text: 'Paid-traffic landing page for a turf installer: offer up top, proof and project photos below, one quote form that drops straight into the CRM.',
    stats: [['Quote', 'Lead form'], ['Local', 'Service area'], ['GHL', 'Built in']],
  },
  {
    niche: 'Roofing', place: 'South Florida', src: F + 'ecosmart.webp', images: [F + 'ecosmart.webp', F + 'ecosmart-ty.webp'],
    href: 'https://start.ecosmartconstruct.com/opt-in/',
    tagline: 'Quiz opt-in and thank-you flow',
    text: 'Four-question roof estimate quiz, then a thank-you page that sets up the call, with the lead and its answers synced back to the pipeline.',
    stats: [['2', 'Pages'], ['Quiz', '4 questions'], ['GHL', 'Built in']],
  },
  {
    niche: 'Cosmetic dentistry', place: 'San Antonio, TX', src: F + 'dougherty.webp', images: [F + 'dougherty.webp', F + 'dougherty-book.webp'],
    href: 'https://partners.doughertycosmeticdentistry.com/opt-in',
    tagline: 'VSL opt-in and booking flow',
    text: 'Long-form smile makeover page with a doctor video, treatment options and objection handling, then a two-step form that hands off to the practice calendar.',
    stats: [['2', 'Pages'], ['VSL', 'Opt-in'], ['GHL', 'Built in']],
  },
  {
    niche: 'Solar', place: 'Maine', src: F + 'suncovia.webp', images: [F + 'suncovia.webp', F + 'suncovia-book.webp'],
    href: 'https://start.suncovia.com/opt-in',
    tagline: 'Qualifying survey and booking',
    text: 'Homeowner survey that screens for fit before anything else, then a "you qualify" booking page for a virtual solar assessment.',
    stats: [['2', 'Pages'], ['Survey', 'Qualifies'], ['GHL', 'Built in']],
  },
  {
    niche: 'Window replacement', place: 'Georgia', src: F + 'windowc.webp', images: [F + 'windowc.webp', F + 'windowc-book.webp'],
    href: 'https://start.windowcomfort.com/guaranteed-new',
    tagline: 'Picture quiz and estimate booking',
    text: 'One-screen picture quiz for a free window estimate, followed by step two: booking the in-home consultation on the calendar.',
    stats: [['2', 'Pages'], ['Quiz', 'Picture'], ['GHL', 'Built in']],
  },
  {
    niche: 'Singles social club', place: 'Tampa, FL', src: F + 'events.webp', images: [F + 'events.webp'],
    href: 'https://start.eventsandadventures.com/tampa-new',
    tagline: 'City membership page',
    text: 'Long-scroll membership page for one city: video intro, member benefits, trips, local events and reviews, with join buttons all the way down.',
    stats: [['VSL', 'Sales page'], ['Local', 'City page'], ['GHL', 'Built in']],
  },
  {
    niche: 'HVAC', place: 'Treasure Coast, FL', src: F + 'airdocs.webp', images: [F + 'airdocs.webp', F + 'airdocs-ty.webp'],
    tagline: 'Service-call funnel',
    text: 'AC repair and install funnel: a short opt-in for the service call and a thank-you page that sets expectations for the follow-up.',
    stats: [['2', 'Pages'], ['Opt-in', 'Lead form'], ['GHL', 'Built in']],
  },
  {
    niche: 'Roofing', place: 'Seattle area', src: F + 'mnh.webp', images: [F + 'mnh.webp'],
    href: 'https://start.mnhroofingservices.com/opt-in',
    tagline: 'Quiz-style opt-in',
    text: 'A few quick questions about the roof before the contact step, so every lead lands in the CRM already qualified.',
    stats: [['Quiz', 'Opt-in'], ['Qualified', 'Leads'], ['GHL', 'Built in']],
  },
  {
    niche: 'Debt consulting', place: 'Finance', src: F + 'ffn.webp', images: [F + 'ffn.webp'],
    href: 'https://launch.forwardfinancialnetwork.com/book-a-call',
    tagline: 'Book-a-call page',
    text: 'Straight-to-calendar page for a debt consultation offer: short pitch, embedded booking calendar, booked calls routed to the sales team.',
    stats: [['Calendar', 'Embedded'], ['Calls', 'Booked direct'], ['GHL', 'Built in']],
  },
  {
    niche: 'Law-firm SEO', place: 'B2B', src: F + 'dominus.webp', images: [F + 'dominus.webp'],
    href: 'https://info.dominusseo.com/opt-in/',
    tagline: 'Free training opt-in',
    text: 'Video-training opt-in aimed at law-firm owners: register for the training, then get walked toward a strategy call.',
    stats: [['Video', 'Training'], ['B2B', 'Audience'], ['GHL', 'Built in']],
  },
  {
    niche: 'Franchise consulting', place: 'B2B', src: F + 'frannexus.webp', images: [F + 'frannexus.webp'],
    href: 'https://start.frannexus.com/guaranteed',
    tagline: 'Guarantee-led sales page',
    text: 'Long-form page built around a results guarantee: video up top, offer breakdown and FAQs, and a call booking at the end.',
    stats: [['VSL', 'Sales page'], ['Long', 'Form'], ['GHL', 'Built in']],
  },
  {
    niche: 'Real estate investing', place: 'Short-term rentals', src: F + 'kleer.webp', images: [F + 'kleer.webp'],
    href: 'https://start.kleercircle.com/guaranteed',
    tagline: 'Investor sales page',
    text: 'Sales page for a short-term-rental investing program: video, proof, offer stack and an application to book a call.',
    stats: [['VSL', 'Sales page'], ['Apply', 'To book'], ['GHL', 'Built in']],
  },
  {
    niche: 'Pet care marketing', place: 'B2B', src: F + 'dogc.webp', images: [F + 'dogc.webp'],
    href: 'https://start.dogconnectors.com/petcare',
    tagline: 'Offer walkthrough page',
    text: 'Page for pet-care business owners that walks through the offer in slides, then asks them to book a call.',
    stats: [['Slides', 'Walkthrough'], ['B2B', 'Audience'], ['GHL', 'Built in']],
  },
]

const galleries = [
  {
    title: 'Lead-magnet statics',
    blurb: 'Meta static ads for Window Warrior Group’s fashion-finance lead magnets: audits, buy-plan calculators and a free ebook, each feeding the GHL lead flow.',
    cardHeightRem: 13,
    images: Array.from({ length: 12 }, (_, i) => `${A}wwg-${String(i + 1).padStart(2, '0')}.webp`),
  },
  {
    title: 'Home-service statics',
    blurb: 'Scroll-stopping statics for local service clients: pools, pest control, windows, restoration, junk removal and pet care.',
    cardHeightRem: 13,
    images: [
      'pools-paper', 'pest-trial', 'restore-undo', 'junk-gameday', 'window-view', 'dog-stoneage',
      'pools-view', 'pest-sign', 'restore-fire', 'junk-city', 'dog-court',
    ].map(n => `${A}static-${n}.webp`),
  },
  {
    title: 'Ad posters',
    blurb: 'Earlier poster designs for roofing, auto detailing, moving and window replacement offers.',
    cardHeightRem: 13,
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
        aria-label={`${pg.niche} funnel details`}
        onClick={e => { e.stopPropagation(); onPick(pg) }}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onPick(pg) } }}
        className={`group/tile relative block cursor-pointer rounded-2xl p-1.5 ${T} hover:-translate-y-1 hover:bg-brown-400/10`}
      >
        <Frame src={pg.src} imgClass={`h-72 duration-[4000ms] ease-in-out transition-[object-position] motion-reduce:transition-none group-hover/tile:object-bottom`} />
        {pg.href && (
          <a
            href={pg.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy > 0 ? -1 : 0}
            onClick={e => e.stopPropagation()}
            aria-label={`Open the ${pg.niche} page in a new tab`}
            title="Open in new tab"
            className={`absolute right-3 top-8 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm text-white opacity-0 backdrop-blur-sm ${T} group-hover/tile:opacity-100 focus:opacity-100 hover:bg-brown-400 hover:text-darker-bg`}
          >
            <LuArrowUpRight className="h-4 w-4" />
          </a>
        )}
        <div className="mt-2 flex items-baseline justify-between gap-2 px-1 text-xs">
          <span className="truncate font-semibold text-text-brown dark:text-text-cream">{pg.niche}</span>
          <span className="shrink-0 text-text-gray dark:text-text-cream/55">{pg.place}</span>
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

// App-card style popup for one funnel: screenshot header with a status badge,
// niche, coloured tagline, description, stat pills and the two actions.
function FunnelModal({ page, onClose, onViewFull }){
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
      className="fixed inset-0 z-[999998] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${page.niche} funnel`}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-3xl surface shadow-2xl ring-1 ring-text-brown/10 dark:ring-text-cream/10"
      >
        <button
          type="button"
          onClick={() => onViewFull(page)}
          className="group/shot relative block h-56 w-full overflow-hidden bg-white"
          aria-label="View the full page"
        >
          <img src={page.src} alt={`${page.niche} funnel page`} className="h-full w-full object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover/shot:object-bottom motion-reduce:transition-none" />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
        </button>
        <span className={`absolute right-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-widest ${page.href ? 'bg-emerald-500 text-white' : 'bg-black/70 text-white'}`}>
          {page.href ? 'LIVE' : 'SCREENS'}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-2xl font-heading font-bold text-text-brown dark:text-text-cream">{page.niche}</h3>
            <span className="shrink-0 text-xs text-text-gray dark:text-text-cream/55">{page.place}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-brown-400">{page.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-text-gray dark:text-text-cream/75">{page.text}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {page.stats.map(([v, l]) => (
              <div key={l} className="rounded-xl border border-text-brown/10 px-3 py-2 dark:border-text-cream/10">
                <p className="text-sm font-bold text-text-brown dark:text-text-cream">{v}</p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-text-gray dark:text-text-cream/50">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-2">
            {page.href && (
              <a
                href={page.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brown-400 px-4 py-2.5 text-center text-sm font-semibold text-darker-bg no-underline transition-opacity hover:opacity-90"
              >
                Open live page <LuArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onViewFull(page)}
              className="flex-1 rounded-xl border border-text-brown/20 px-4 py-2.5 text-sm font-semibold text-text-brown transition-colors hover:border-brown-400 hover:text-brown-400 dark:border-text-cream/20 dark:text-text-cream"
            >
              View full page{page.images.length > 1 ? `s (${page.images.length})` : ''}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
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
            <p className="text-xs text-text-gray dark:text-text-cream/60">{pages.length} pages across {new Set(pages.map(p => p.niche)).size} niches · click one for details</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-text-brown/15 text-text-brown hover:border-brown-400 hover:text-brown-400 dark:border-text-cream/15 dark:text-text-cream">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <ul className="grid gap-4 overflow-y-auto p-5 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((pg, i) => (
            <motion.li
              key={pg.src}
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
                  <span className={`absolute right-2.5 top-2.5 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-widest text-white ${pg.href ? 'bg-emerald-500' : 'bg-black/70'}`}>{pg.href ? 'LIVE' : 'SCREENS'}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-heading font-bold text-text-brown dark:text-text-cream">{pg.niche}</p>
                    <p className="shrink-0 text-[11px] text-text-gray dark:text-text-cream/55">{pg.place}</p>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-brown-400">{pg.tagline}</p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-text-gray dark:text-text-cream/60">Details →</span>
                    {pg.href && (
                      <a href={pg.href} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="inline-flex items-center gap-1 font-semibold text-brown-400 hover:underline">
                        Open live <LuArrowUpRight className="h-3.5 w-3.5" />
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
  const navBtn = 'absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors'

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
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
      <button onClick={onClose} aria-label="Close preview" className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-white/90 hover:text-white">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      {many && (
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
  const closeList = React.useCallback(() => setFunnelList(false), [])
  const pickFromList = React.useCallback(pg => { setFunnelList(false); setFunnel(pg) }, [])
  const closeFunnel = React.useCallback(() => setFunnel(null), [])
  const viewFunnel = React.useCallback(pg => {
    setFunnel(null)
    setPreview({ gallery: { title: pg.niche, images: pg.images }, index: 0 })
  }, [])

  const open = React.useCallback((gallery, index) => setPreview({ gallery, index }), [])
  const close = React.useCallback(() => setPreview(null), [])
  const step = React.useCallback((dir) => {
    setPreview(p => p && ({ ...p, index: (p.index + dir + p.gallery.images.length) % p.gallery.images.length }))
  }, [])

  return (
    <section id="projects" className="py-14 bg-text-cream dark:bg-darker-bg projects-criss-cross overflow-hidden">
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
            text="A client tracker I built: a delivery pipeline board, a page per client, and a lead-flow builder with live run logs."
            gallery={dashboard}
            onOpen={open}
            index={2}
          >
            <SpreadPreview images={[S + 'dash-client.webp', S + 'dash-pipeline.webp', S + 'dash-workflows.webp']} />
          </BentoCard>

          <BentoCard icons={['React', 'Vercel']} title="Side builds" text="Storefronts and an AI app, shipped on my own." index={3}>
            <SideBuilds />
          </BentoCard>

          <BentoCard
            id="funnels"
            className="md:col-span-3"
            icons={['GoHighLevel', 'Meta Ads']}
            title="Client funnels"
            text="Live funnels across niches: quiz opt-ins, booking pages and long-form sales pages, each wired to the CRM and the ad pixel. Hover a page to scroll it, click for details."
            onActivate={() => setFunnelList(true)}
            countLabel={`See all ${funnels.length} funnels`}
            index={4}
          >
            <FunnelCarousel pages={funnels} onPick={setFunnel} />
          </BentoCard>

          <motion.article
            id="templates"
            {...reveal}
            transition={{ duration: 0.5, ease, delay: 0.25 }}
            className="relative min-w-0 scroll-mt-28 rounded-3xl surface ring-1 ring-text-brown/10 dark:ring-text-cream/10 p-4 sm:p-6 md:col-span-3"
          >
            <div className="flex flex-wrap items-end justify-between gap-3 px-2 sm:px-0">
              <div>
                <IconTiles names={['React', 'Tailwind']} />
                <h3 className="mt-4 text-xl font-heading font-semibold text-text-brown dark:text-text-cream">Funnel templates</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-gray dark:text-text-cream/70">
                  The same funnel patterns, rebuilt from scratch with made-up brands. Pick a page and a niche, switch to mobile, and click through it: the quiz, forms and calendar all work.
                </p>
              </div>
              <p className="text-xs text-text-gray dark:text-text-cream/55">{templateCount} templates · {nicheCount} niches · demo only, nothing is sent</p>
            </div>
            <div className="mt-5">
              <FunnelTemplates />
            </div>
          </motion.article>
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
      {funnel && <FunnelModal page={funnel} onClose={closeFunnel} onViewFull={viewFunnel} />}
      {preview && <Lightbox state={preview} onClose={close} onStep={step} />}
    </section>
  )
}
