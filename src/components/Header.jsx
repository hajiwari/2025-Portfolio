import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { HiSun, HiMoon } from 'react-icons/hi'
import { LuMenu, LuX } from 'react-icons/lu'
import { groups } from './SideNav'

export default function Header(){
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  
  // Check if this is a first visit - do this IMMEDIATELY, synchronously
  const [isFirstVisit] = useState(() => {
    if (typeof window === 'undefined') return true
    return !sessionStorage.getItem('heroAnimationSeen')
  })
  
  const [ready, setReady] = useState(() => {
    if (typeof window === 'undefined') return false
    return !isFirstVisit // Only show immediately if NOT first visit
  })

  // Initialize dark mode state synchronously to prevent flash
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const enabled = saved ? saved === 'dark' : prefersDark
    // Apply theme immediately during initialization
    document.documentElement.classList.toggle('dark', enabled)
    return enabled
  })

  // Remove the useEffect that was causing the flash
  // Theme is now set synchronously in useState initializer

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrolled(scrollPosition > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isFirstVisit) {
      // On return visits, header is already shown via initial state
      return
    }
    
    // On first visit, wait for hero animation to complete
    let timeout = setTimeout(() => setReady(true), 10000) // safety fallback (hero + extra 2s)
    const onReady = () => {
      clearTimeout(timeout)
      // Add extra 0.1s delay before revealing header
      timeout = setTimeout(() => setReady(true), 100)
    }
    window.addEventListener('hero:ready', onReady)
    return () => {
      window.removeEventListener('hero:ready', onReady)
      clearTimeout(timeout)
    }
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  // Close mobile menu when navigating
  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  // IMMEDIATELY return null for first visits before ANY rendering
  if (isFirstVisit && !ready) {
    return null
  }

  // Don't render header at all on first visit until ready
  if (isFirstVisit && !ready) {
    return (
      <>
        {/* Floating Theme Toggle - still show on first visit */}
        <motion.button 
          onClick={toggle} 
          aria-label="Toggle dark mode" 
          className="fixed bottom-6 right-6 z-40 p-4 bg-black text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ delay: 0.05, duration: 0.3 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            key={dark}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {dark ? <HiSun className="w-6 h-6" /> : <HiMoon className="w-6 h-6" />}
          </motion.div>
        </motion.button>
      </>
    )
  }

  return (
    <>
      <motion.header 
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: ready ? 0 : -120, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed w-full z-40 lg:hidden backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'bg-white/70 dark:bg-black/60' : 'bg-white dark:bg-black'
        }`}
      > 
        <div className="flex items-center justify-between px-4 py-2.5">
          <a href="#home" className="flex items-center gap-2.5 no-underline">
            <span className="flex h-10 w-10 items-end justify-center overflow-hidden rounded-full bg-brown-400/20 ring-1 ring-text-brown/10 dark:ring-text-cream/15">
              <img src="/avatar.webp" alt="" className="h-11 w-auto max-w-none translate-y-1" />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-heading font-bold uppercase tracking-[0.12em] text-text-brown dark:text-text-cream">Jaime Dela Cruz III</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brown-400">Automation specialist</span>
            </span>
          </a>
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-text-brown dark:text-text-cream"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4" onClick={e => { if (e.target.closest('a')) setMenuOpen(false) }}>
                {groups.map((g, i) => (
                  <div key={i} className="border-t border-text-brown/10 py-1.5 dark:border-text-cream/10">
                    {g.map(({ id, label, icon: Icon, sub }) => (
                      <a
                        key={id}
                        href={`#${id}`}
                        className={`flex items-center gap-3 rounded-lg no-underline text-text-brown hover:bg-brown-400/10 dark:text-text-cream ${sub ? 'py-1.5 pl-9 pr-3 text-sm text-text-gray dark:text-text-cream/70' : 'px-3 py-2.5 text-[15px] font-medium'}`}
                      >
                        <Icon className={sub ? 'h-4 w-4' : 'h-5 w-5'} />
                        {label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
      
      {/* Floating Theme Toggle */}
      <motion.button 
        onClick={toggle} 
        aria-label="Toggle dark mode" 
        className="fixed bottom-6 right-6 z-40 lg:hidden p-4 bg-black text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: ready ? 1 : 0, opacity: ready ? 1 : 0 }}
        transition={{ delay: 0.05, duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          key={dark}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {dark ? <HiSun className="w-6 h-6" /> : <HiMoon className="w-6 h-6" />}
        </motion.div>
      </motion.button>
    </>
  )
}
