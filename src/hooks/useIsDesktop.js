import React from 'react'

// true at the lg breakpoint (1024px) and up, where the left rail and the
// desktop Home are shown. Used where only one of two layouts may own a
// framer-motion layoutId at a time.
const QUERY = '(min-width: 1024px)'

export default function useIsDesktop(){
  const [on, setOn] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches)
  React.useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const update = () => setOn(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return on
}
