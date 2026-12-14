import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'

const params = new URLSearchParams(window.location.search)
const root = createRoot(document.getElementById('root'))

// ?f=<id> opens one funnel rebuild as a full page; anything else is the site.
if (params.get('f')) {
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
