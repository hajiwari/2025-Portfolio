import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import HomeIntro from './components/HomeIntro'
import MobileHome from './components/MobileHome'
import Footer from './components/Footer'
import Services from './components/Services'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ScrollingPath from './components/ScrollingPath'
import IntroRun from './components/IntroRun'
import SideNav from './components/SideNav'
import LoopCanvas from './components/LoopCanvas'

const SECTIONS = ['home', 'services', 'experience', 'projects', 'web', 'systems', 'funnels', 'design', 'testimonials', 'contact']

export default function App(){
  // Enhanced smooth scroll management with proper top positioning
  React.useEffect(() => {
    // IMMEDIATE scroll to top on any page load - before anything else
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
    
    // Scroll to top on initial page load/reload
    const scrollToTop = () => {
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }

    const scrollToSection = (el, smooth = true) => {
      if (!el) return
      // Top bar below lg; on lg the nav is a left rail, so only a small gap.
      const headerHeight = window.innerWidth >= 1024 ? 32 : 120
      const rect = el.getBoundingClientRect()
      const targetY = window.scrollY + rect.top - headerHeight
      window.scrollTo({ 
        top: Math.max(0, targetY), 
        behavior: smooth ? 'smooth' : 'instant' 
      })
    }

    // Handle hash-based navigation for smooth scrolling
    const onDocClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]')
      if (!a) return
      
      const href = a.getAttribute('href') || ''
      if (href === '#' || href.length < 2) return
      
      const sectionId = href.slice(1)
      if (!SECTIONS.includes(sectionId)) return
      
      const el = document.getElementById(sectionId)
      if (!el) return
      
      e.preventDefault()
      
      // Update URL without page reload for better UX and SEO
      try { 
        history.replaceState(null, '', href) 
      } catch {}
      
      if (sectionId === 'home') {
        scrollToTop()
      } else {
        scrollToSection(el, true) // Always smooth for clicks
      }
    }

    // Handle hash changes (browser back/forward, direct URL access)
    const onHashChange = () => {
      const hash = (window.location.hash || '').replace('#', '')
      if (!hash) {
        scrollToTop()
        return
      }
      
      if (!SECTIONS.includes(hash)) return
      
      const el = document.getElementById(hash)
      if (el) {
        if (hash === 'home') {
          scrollToTop()
        } else {
          scrollToSection(el, false) // No smooth for initial load
        }
      }
    }

    // Handle initial page load
    const handleInitialLoad = () => {
      // Force scroll to absolute top immediately and aggressively
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
      
      // Clear any hash from URL on page load/reload
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search)
      }
      
      // Force another scroll after a tiny delay to ensure it sticks
      setTimeout(() => {
        window.scrollTo(0, 0)
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
      }, 10)
    }

    document.addEventListener('click', onDocClick)
    window.addEventListener('hashchange', onHashChange)
    
    // Handle initial load
    handleInitialLoad()

    return () => {
      document.removeEventListener('click', onDocClick)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-text-brown dark:bg-darker-bg dark:text-text-cream font-body">
      {/* Center progress line: under the hero down to Contact */}
      <IntroRun />
      {/* Hairline loops behind the whole page, rail included; hidden over Projects */}
      <LoopCanvas hideOver="#projects" className="fixed inset-0 z-[1]" />
      <SideNav />
      <Header />
      {/* lg: content sits right of the 18rem rail. Margin (not padding) so the
          centre line, positioned at left-1/2 of this box, stays centred. */}
      <div className="relative flex flex-1 flex-col lg:ml-72">
        <ScrollingPath />
        <main className="flex-1">
          {/* Home fills exactly one screen: headliner + stack, then the hero
              (which carries the stats and quick-access row). */}
          <div id="home" className="flex flex-col lg:min-h-screen">
            <HomeIntro />
            <Hero />
            <MobileHome />
          </div>
          <Services />
          <Experience />
          <Projects />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
