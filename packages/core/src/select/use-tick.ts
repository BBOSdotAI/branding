import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const MOVE = 90
/** Long enough to see where the tick goes. */
const HOLD = 240

/** The one tick of a list: it closes to a dot, runs to the row with [data-chosen] and opens there. The list waits for it before it closes. place() is for the ref of the list. */
export function useTick(chosen: string | null) {
  const [open, setOpen] = useState(false)
  const [moving, setMoving] = useState(false)
  const element = useRef<HTMLElement>(null)
  const before = useRef(chosen)
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined)

  const move = (pace: 0 | 1) => {
    const label = element.current?.querySelector<HTMLElement>('[data-chosen] [data-label]')
    if (!label?.offsetHeight) return
    element.current!.style.setProperty('--tick-pace', String(pace))
    element.current!.style.setProperty('--tick-top', `${label.offsetTop + label.offsetHeight / 2}px`)
  }
  const place = useCallback((list: HTMLElement | null) => {
    element.current = list
    // jsdom has none.
    if (!list || typeof ResizeObserver === 'undefined') return
    // The list is in the page before it is shown, and has no sizes until then.
    const sizes = new ResizeObserver(() => move(0))
    sizes.observe(list)
    return () => sizes.disconnect()
  }, [])
  useLayoutEffect(() => {
    if (before.current === chosen) return
    before.current = chosen
    if (!element.current?.offsetHeight) return
    move(1)
    setMoving(true)
    const timer = setTimeout(() => setMoving(false), MOVE)
    return () => {
      clearTimeout(timer)
      setMoving(false)
    }
  }, [chosen])
  useEffect(() => () => clearTimeout(closing.current), [])

  const onOpenChange = (next: boolean, { reason }: { reason: string }) => {
    clearTimeout(closing.current)
    const still = typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches
    if (next || reason !== 'item-press' || still) setOpen(next)
    else closing.current = setTimeout(() => setOpen(false), HOLD)
  }
  return { open, onOpenChange, place, moving }
}
