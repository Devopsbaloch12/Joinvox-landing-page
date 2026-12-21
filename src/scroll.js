// Lets any component scroll the page smoothly through Lenis (set up in useScrollFx), with a
// native fallback when Lenis is not running (reduced motion).
let lenis = null

export const setLenis = (instance) => { lenis = instance }

export function scrollToY(y, duration = 2.2) {
  if (lenis) lenis.scrollTo(y, { duration })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}
