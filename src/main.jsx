import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'

const params = new URLSearchParams(window.location.search)
const root = createRoot(document.getElementById('root'))

// ?f=<id> opens one funnel rebuild as a full page, ?app=ops the dashboard
// rebuild; anything else is the site.
if (import.meta.env.DEV && params.get('shots') === 'testimonials') {
  import('./dev/TestimonialShots').then(({ default: Shots }) => root.render(<Shots />))
} else if (params.get('app') === 'ops') {
  import('./ops/OpsApp').then(({ default: OpsApp }) => {
    document.documentElement.classList.remove('dark')
    document.title = 'Ops dashboard · rebuild'
    root.render(<OpsApp start={params.get('v') || 'clients'} />)
  })
} else if (params.get('f')) {
  import('./funnels/Standalone').then(({ default: Standalone }) => {
    root.render(<Standalone id={params.get('f')} page={params.get('p')} />)
  })
} else {
  import('./App').then(({ default: App }) => {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
  })
}
