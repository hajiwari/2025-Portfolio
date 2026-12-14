import React from 'react'
import { createPortal } from 'react-dom'
import { FONTS_HREF } from './kit'

// Renders a funnel page inside an iframe so its responsive classes react to
// the frame's width (desktop or phone), not the portfolio's. The page is
// portalled in; the site's stylesheets are copied into the frame's head.
// The frame renders at its real width and is scaled down to fit.
export default function FunnelFrame({ width, height, children, resetKey, onLoad }){
  const box = React.useRef(null)
  const frame = React.useRef(null)
  const [body, setBody] = React.useState(null)
  const [avail, setAvail] = React.useState(0)

  React.useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const doc = frame.current.contentDocument
    doc.open()
    doc.write('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>')
    doc.close()
    document.querySelectorAll('link[rel="stylesheet"], style').forEach(n => doc.head.appendChild(n.cloneNode(true)))
    const fonts = doc.createElement('link')
    fonts.rel = 'stylesheet'
    fonts.href = FONTS_HREF
    doc.head.appendChild(fonts)
    const reset = doc.createElement('style')
    reset.textContent = 'html,body{margin:0;background:#fff;color:#1e293b}body{overflow-x:hidden}html{scrollbar-width:thin}'
    doc.head.appendChild(reset)
    doc.documentElement.className = ''
    setBody(doc.body)
    onLoad && onLoad(doc)
  }, [])

  React.useEffect(() => { frame.current?.contentWindow?.scrollTo(0, 0) }, [resetKey])

  const scale = avail ? Math.min(1, avail / width) : 0
  return (
    <div ref={box} className="w-full min-w-0">
      <div className="mx-auto overflow-hidden" style={{ width: width * scale || '100%', height, visibility: scale ? 'visible' : 'hidden' }}>
        <iframe
          ref={frame}
          title="Funnel preview"
          style={{ width, height: scale ? `calc(${typeof height === 'number' ? `${height}px` : height} / ${scale})` : height, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0, display: 'block', background: '#fff' }}
        />
      </div>
      {body && createPortal(children, body)}
    </div>
  )
}
