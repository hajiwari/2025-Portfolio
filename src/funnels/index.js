// Brandless rebuilds of client funnels. Each entry lazy-loads its pages so
// the portfolio bundle only carries this list. Thumbnails are screenshots of
// the rebuilds themselves (public/projects/funnels/native/).

const T = '/projects/funnels/native/'

export const FUNNELS = [
  {
    id: 'turf', niche: 'Artificial turf', kind: 'Landing page', thumb: T + 'turf.webp',
    tagline: 'Three-step quote quiz with review walls',
    text: 'Multi-select service picker, size and contact steps up top, then trust badges, two scrolling review walls, guarantees and an install gallery.',
    stats: [['3-step', 'Quiz'], ['Marquee', 'Reviews'], ['1', 'Page']],
    pages: [{ id: 'main', label: 'Landing', path: 'free-quote' }],
    load: () => import('./pages/turf.jsx'),
  },
  {
    id: 'roof-fl', niche: 'Roofing', kind: 'Quiz + thank-you', thumb: T + 'roof-fl.webp',
    tagline: 'Quiz opt-in into a next-steps thank-you page',
    text: 'Four roof questions over a photo, a contact step, then a thank-you page with next steps, reviews, a work gallery and a call-now block.',
    stats: [['4', 'Questions'], ['2', 'Pages'], ['Auto', 'Advance']],
    pages: [{ id: 'main', label: 'Opt-in', path: 'opt-in' }, { id: 'ty', label: 'Thank you', path: 'thank-you' }],
    load: () => import('./pages/roofFl.jsx'),
  },
  {
    id: 'dental', niche: 'Cosmetic dentistry', kind: 'VSL + scheduler', thumb: T + 'dental.webp',
    tagline: 'Long-form video page into a two-step booking',
    text: 'Dark, premium sales page: video, pain points, treatment options, process, objections, FAQ and a step-one form that hands off to a week-view scheduler.',
    stats: [['VSL', 'Sales page'], ['2', 'Steps'], ['Week', 'Scheduler']],
    pages: [{ id: 'main', label: 'Opt-in', path: 'opt-in' }, { id: 'book', label: 'Book a call', path: 'book-call' }],
    load: () => import('./pages/dental.jsx'),
  },
  {
    id: 'solar', niche: 'Solar', kind: 'Survey + booking', thumb: T + 'solar.webp',
    tagline: 'Qualifying survey, then "you qualify" booking',
    text: 'Homeowner survey over a hero photo, review marquee, proof tiles and project grid. Qualified leads land on a progress-tracked booking page.',
    stats: [['3', 'Questions'], ['2', 'Pages'], ['Cal', 'Booking']],
    pages: [{ id: 'main', label: 'Survey', path: 'opt-in' }, { id: 'book', label: 'Book a call', path: 'book-a-call' }],
    load: () => import('./pages/solar.jsx'),
  },
  {
    id: 'windows', niche: 'Window replacement', kind: 'Estimate quiz + booking', thumb: T + 'windows.webp',
    tagline: 'Four-step estimate quiz, then a last-step booking page',
    text: 'Quiz card over a house photo: windows or doors, how many, address, then contact. It hands off to a three-panel calendar with today and tomorrow open.',
    stats: [['4', 'Steps'], ['2', 'Pages'], ['Cal', 'Booking']],
    pages: [{ id: 'main', label: 'Opt-in quiz', path: 'estimate' }, { id: 'book', label: 'Book a call', path: 'book-call' }],
    load: () => import('./pages/windows.jsx'),
  },
  {
    id: 'singles', niche: 'Singles social club', kind: 'Membership page', thumb: T + 'singles.webp',
    tagline: 'Long-scroll membership page and join form',
    text: 'Video intro, benefit cards, trips, local spots, how-it-works and rotating reviews, with join buttons all the way down to a short application.',
    stats: [['Long', 'Scroll'], ['2', 'Pages'], ['Auto', 'Reviews']],
    pages: [{ id: 'main', label: 'Landing', path: 'city' }, { id: 'join', label: 'Join', path: 'join' }],
    load: () => import('./pages/singles.jsx'),
  },
  {
    id: 'hvac', niche: 'HVAC', kind: 'Offer page + booking', thumb: T + 'hvac.webp',
    tagline: 'Tune-up offer, booking and thank-you',
    text: 'Offer-led page with project photos and reviews, a booking calendar, then a "you\'re booked" page with next steps.',
    stats: [['3', 'Pages'], ['Offer', 'Led'], ['Cal', 'Booking']],
    pages: [{ id: 'main', label: 'Offer', path: 'offer' }, { id: 'book', label: 'Book', path: 'book' }, { id: 'ty', label: 'Booked', path: 'booked' }],
    load: () => import('./pages/hvac.jsx'),
  },
  {
    id: 'roof-wa', niche: 'Roofing', kind: 'Quiz opt-in', thumb: T + 'roof-wa.webp',
    tagline: 'Same quiz engine, different brand theme',
    text: 'The roofing quiz reskinned through a theme object: colours, photo and copy change while the steps stay the same.',
    stats: [['4', 'Questions'], ['Theme', 'Driven'], ['2', 'Pages']],
    pages: [{ id: 'main', label: 'Opt-in', path: 'opt-in' }, { id: 'ty', label: 'Thank you', path: 'thank-you' }],
    load: () => import('./pages/roofWa.jsx'),
  },
  {
    id: 'debt', niche: 'Debt consulting', kind: 'Book-a-call page', thumb: T + 'debt.webp',
    tagline: 'Straight-to-calendar page with results cards',
    text: 'Booking calendar up top, then success stories with before-and-after payment numbers and a scroll-back CTA.',
    stats: [['Cal', 'Booking'], ['3', 'Stories'], ['1', 'Page']],
    pages: [{ id: 'main', label: 'Book a call', path: 'book-a-call' }],
    load: () => import('./pages/debt.jsx'),
  },
  {
    id: 'law', niche: 'Law-firm SEO', kind: 'Training opt-in', thumb: T + 'law.webp',
    tagline: 'Training video, qualifier and proof',
    text: 'Editorial serif page: training video, ticker, a dark three-step qualifier that opens a calendar, guarantee, growth chart and milestone mock-up.',
    stats: [['VSL', 'Training'], ['3-step', 'Qualifier'], ['Chart', 'Proof']],
    pages: [{ id: 'main', label: 'Training', path: 'opt-in' }],
    load: () => import('./pages/lawSeo.jsx'),
  },
  {
    id: 'franchise', niche: 'Franchise consulting', kind: 'Training + apply', thumb: T + 'franchise.webp',
    tagline: 'Training page with an apply-then-book flow',
    text: 'Autoplay-style video, credentials band, an application that leads into the calendar, stats, a case-study slider and recognition cards.',
    stats: [['VSL', 'Training'], ['Apply', 'Then book'], ['Slider', 'Cases']],
    pages: [{ id: 'main', label: 'Training', path: 'guaranteed' }],
    load: () => import('./pages/franchise.jsx'),
  },
  {
    id: 'str', niche: 'Real estate investing', kind: 'Training + apply', thumb: T + 'str.webp',
    tagline: 'Investor training page with a deadline block',
    text: 'Video, a scrolling property strip, apply-then-book form and a "why now" deadline breakdown.',
    stats: [['VSL', 'Training'], ['Apply', 'Then book'], ['1', 'Page']],
    pages: [{ id: 'main', label: 'Training', path: 'guaranteed' }],
    load: () => import('./pages/str.jsx'),
  },
  {
    id: 'pet', niche: 'Pet care marketing', kind: 'Slides walkthrough', thumb: T + 'pet.webp',
    tagline: 'Clickable slide deck, then book a call',
    text: 'A slide-deck walkthrough of the offer, video testimonials, and a schedule-call bar that opens the booking page.',
    stats: [['5', 'Slides'], ['2', 'Pages'], ['Cal', 'Booking']],
    pages: [{ id: 'main', label: 'Walkthrough', path: 'petcare' }, { id: 'book', label: 'Book a call', path: 'book' }],
    load: () => import('./pages/pet.jsx'),
  },
]

export const funnelById = Object.fromEntries(FUNNELS.map(f => [f.id, f]))
export const fakeDomain = f => `${f.niche.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}.example`
