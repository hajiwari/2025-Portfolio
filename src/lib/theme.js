// Theme switch with a circular reveal from the toggle button.
// Going dark: the dark page grows out of the button (circle in).
// Going light: the dark page shrinks back into the button (circle out).
// Falls back to an instant switch without the View Transitions API or when
// the visitor prefers reduced motion.
export function setTheme(next, event){
  const root = document.documentElement
  const apply = () => {
    root.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduce) return apply()

  const box = event?.currentTarget?.getBoundingClientRect?.()
  const x = box ? box.left + box.width / 2 : window.innerWidth / 2
  const y = box ? box.top + box.height / 2 : 0
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

  root.dataset.themeAnim = next ? 'in' : 'out'
  const t = document.startViewTransition(apply)
  t.ready.then(() => {
    const grow = [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]
    root.animate(
      { clipPath: next ? grow : [...grow].reverse() },
      // Growing eases in and out; shrinking starts fast so the dark page
      // visibly pulls back into the button right away.
      next
        ? { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both', pseudoElement: '::view-transition-new(root)' }
        : { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both', pseudoElement: '::view-transition-old(root)' }
    )
  }).catch(() => {})
  t.finished.finally(() => { delete root.dataset.themeAnim })
}

export const toggleTheme = event => setTheme(!document.documentElement.classList.contains('dark'), event)
