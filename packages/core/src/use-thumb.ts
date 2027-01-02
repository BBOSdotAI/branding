import { useLayoutEffect, useRef } from 'react'

const LEAD = 'var(--os-lead)'

/**
 * Says where the chosen item of a row is, the one with [data-chosen], for thumbStyles to draw a thumb that slides.
 * The edge in front is quick, the edge behind is slow. The ref goes on the row.
 */
export function useThumb(chosen: unknown) {
  const row = useRef<HTMLDivElement>(null)
  const left = useRef<number>(undefined)
  const place = (jump: boolean) => {
    const item = row.current?.querySelector<HTMLElement>('[data-chosen]')
    if (!row.current || !item?.offsetWidth) return
    const slide = !jump && left.current !== undefined
    const right = item.offsetLeft > (left.current ?? 0)
    left.current = item.offsetLeft
    const values = { left: `${item.offsetLeft}px`, width: `${item.offsetWidth}px`, 'left-pace': slide ? (right ? 1 : LEAD) : 0, 'right-pace': slide ? (right ? LEAD : 1) : 0, shown: 1, item: 'transparent' }
    for (const [name, value] of Object.entries(values)) row.current.style.setProperty(`--thumb-${name}`, String(value))
  }
  useLayoutEffect(() => place(false), [chosen])
  useLayoutEffect(() => {
    // jsdom has none.
    if (!row.current || typeof ResizeObserver === 'undefined') return
    let first = true
    const sizes = new ResizeObserver(() => {
      if (!first) place(true)
      first = false
    })
    sizes.observe(row.current)
    return () => sizes.disconnect()
  }, [])
  return row
}
