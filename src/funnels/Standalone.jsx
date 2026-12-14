import React from 'react'
import { FONTS_HREF } from './kit'
import { funnelById, FUNNELS } from './index'
import { useFunnelModule } from './FunnelPlayer'

// Full-page view of one rebuild: /?f=<id>&p=<page>. Used by "open as a full
// page" and to shoot the thumbnails.
export default function Standalone({ id, page }){
  const f = funnelById[id] || FUNNELS[0]
  const [pg, setPg] = React.useState(f.pages.some(p => p.id === page) ? page : f.pages[0].id)
  const mod = useFunnelModule(f)

  React.useEffect(() => {
    document.documentElement.classList.remove('dark')
    document.body.style.background = '#fff'
    document.title = `${f.niche} · funnel rebuild`
    const l = document.createElement('link')
    l.rel = 'stylesheet'
    l.href = FONTS_HREF
    document.head.appendChild(l)
  }, [f])

  const go = to => {
    if (!mod?.[to]) return
    setPg(to)
    window.history.replaceState(null, '', `?f=${f.id}&p=${to}`)
    window.scrollTo(0, 0)
  }
  const Page = mod?.[pg]
  return Page ? <Page key={pg} go={go} /> : null
}
