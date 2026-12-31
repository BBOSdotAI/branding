export type Press = { clientX: number, clientY: number, currentTarget: Element }

/** The page as "change" leaves it opens as a circle from where the person pressed. */
export function wipe({ clientX, clientY, currentTarget }: Press, change: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const { left, top, width, height } = currentTarget.getBoundingClientRect()
  // A press of the keyboard has no point.
  const [x, y] = clientX || clientY ? [clientX, clientY] : [left + width / 2, top + height / 2]
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(change).ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.1, 1)', pseudoElement: '::view-transition-new(root)' },
  )).catch(() => {}) // the browser skipped it: the page has already changed
}
