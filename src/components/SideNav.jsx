import React from 'react'
import { motion } from 'framer-motion'
import {
  LuHouse, LuLayers, LuBriefcase, LuFolderOpen, LuWorkflow, LuLayoutDashboard,
  LuPanelsTopLeft, LuLayoutTemplate, LuPalette, LuMail, LuLinkedin, LuGithub, LuSun, LuMoon,
} from 'react-icons/lu'

// Fixed left rail on large screens. Every link is a normal #hash anchor, so
// App's click handler does the smooth scroll; this component tracks which
// section is in view and highlights it. Groups are split by divider lines.
export const groups = [
  [{ id: 'home', label: 'Home', icon: LuHouse }],
  [
    { id: 'services', label: 'Services', icon: LuLayers },
    { id: 'experience', label: 'Experience', icon: LuBriefcase },
  ],
  [
    { id: 'projects', label: 'Projects', icon: LuFolderOpen },
    { id: 'systems', label: 'Automations', icon: LuWorkflow, sub: true },
    { id: 'web', label: 'Ops dashboard', icon: LuLayoutDashboard, sub: true },
    { id: 'funnels', label: 'Client funnels', icon: LuPanelsTopLeft, sub: true },
    { id: 'templates', label: 'Funnel templates', icon: LuLayoutTemplate, sub: true },
    { id: 'design', label: 'Ad design', icon: LuPalette, sub: true },
  ],
  [{ id: 'contact', label: 'Contact', icon: LuMail }],
]
const order = groups.flat().map(i => i.id)

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaimedelacruziii/', icon: LuLinkedin },
  { label: 'GitHub', href: 'https://github.com/hajiwari', icon: LuGithub },
  { label: 'Email', href: 'mailto:office.jaimedelacruziii@gmail.com', icon: LuMail },
]

function useActiveSection(){
  const [active, setActive] = React.useState('home')
  React.useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = 'home'
      for (const id of order) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // At the very bottom the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return active
}

function useTheme(){
  const [dark, setDark] = React.useState(() => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'))
  React.useEffect(() => {
    // Stay in step with the floating toggle used on smaller screens.
    const mo = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])
  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }
  return [dark, toggle]
}

const circle = 'flex h-11 w-11 items-center justify-center rounded-full border border-text-brown/15 bg-white/70 text-text-brown shadow-sm transition-colors hover:border-brown-400 hover:text-brown-400 dark:border-text-cream/15 dark:bg-white/5 dark:text-text-cream'

function Divider(){
  return <hr className="my-3 [@media(max-height:900px)]:my-1.5 border-0 border-t border-text-brown/10 dark:border-text-cream/10" />
}

function NavLink({ id, label, icon: Icon, sub, active }){
  const on = active === id
  return (
    <a
      href={`#${id}`}
      aria-current={on ? 'true' : undefined}
      className={`relative z-0 flex items-center gap-3.5 rounded-xl no-underline transition-colors duration-300 ${
        sub ? 'py-2 pl-9 pr-3 text-sm [@media(max-height:900px)]:py-1.5 [@media(max-height:800px)]:!py-1' : 'px-4 py-3 text-[15px] font-medium [@media(max-height:900px)]:py-2.5 [@media(max-height:800px)]:!py-2'
      } ${on ? 'text-text-brown dark:text-text-cream' : 'text-text-gray hover:text-text-brown dark:text-text-cream/60 dark:hover:text-text-cream'}`}
    >
      {on && (
        <motion.span
          layoutId="sidenav-active"
          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          className="absolute inset-0 -z-10 rounded-xl bg-text-brown/[0.06] ring-2 ring-brown-400 dark:bg-text-cream/[0.06]"
        />
      )}
      <Icon className={`shrink-0 ${sub ? 'h-4 w-4' : 'h-5 w-5'} ${on ? 'text-brown-400' : ''}`} />
      <span>{label}</span>
    </a>
  )
}

export default function SideNav(){
  const active = useActiveSection()
  const [dark, toggleTheme] = useTheme()

  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col overflow-y-auto border-r border-text-brown/10 bg-[#faf6ef]/85 px-5 pb-5 pt-6 backdrop-blur-md dark:border-text-cream/10 dark:bg-black/75 lg:flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [@media(max-height:900px)]:pt-4 [@media(max-height:800px)]:!pb-2"
      aria-label="Sections"
    >
      <a href="#home" className="group flex flex-col items-center text-center no-underline">
        {/* Theme-aware glow behind the bust (the image itself is transparent). */}
        <span className="relative flex h-44 w-full shrink-0 justify-center [@media(max-height:900px)]:h-32 [@media(max-height:800px)]:!h-24 bg-[radial-gradient(closest-side,rgba(255,255,255,.9),rgba(233,220,200,.45)_60%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(186,142,100,.25),rgba(186,142,100,.06)_60%,transparent)]">
          <img
            src="/avatar.webp"
            alt="Illustrated avatar of Jaime"
            width="151"
            height="176"
            className="h-44 w-auto [@media(max-height:900px)]:h-32 [@media(max-height:800px)]:!h-24 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-2 group-hover:scale-105"
          />
        </span>
        <span className="mt-2 text-xl font-heading font-bold text-text-brown dark:text-text-cream">Jaime Dela Cruz III</span>
        <span className="mt-0.5 text-sm text-text-gray dark:text-text-cream/55">Automation specialist</span>
      </a>

      <div className="mt-5 flex justify-center gap-2.5 [@media(max-height:900px)]:mt-3">
        {socials.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} title={label} className={circle}>
            <Icon className="h-[18px] w-[18px]" />
          </a>
        ))}
        <button type="button" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode" className={circle}>
          {dark ? <LuSun className="h-[18px] w-[18px]" /> : <LuMoon className="h-[18px] w-[18px]" />}
        </button>
      </div>

      <nav className="mt-3">
        {groups.map((g, i) => (
          <React.Fragment key={i}>
            <Divider />
            <div className="flex flex-col gap-1">
              {g.map(item => <NavLink key={item.id} {...item} active={active} />)}
            </div>
          </React.Fragment>
        ))}
        <Divider />
      </nav>

      <p className="mt-auto pt-4 text-xs leading-relaxed text-text-gray dark:text-text-cream/45">
        © {new Date().getFullYear()}<br />Jaime Dela Cruz III. All rights reserved.
      </p>
    </motion.aside>
  )
}
