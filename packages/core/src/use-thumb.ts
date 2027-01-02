import { useLayoutEffect, useRef } from 'react'

const LEAD = 'var(--os-lead)'

/** Says where an item of a row is, for thumbStyles. The edge in front is quick, the edge behind is slow. from: the left of the item before, none for a jump. */
export function placeThumb(row: HTMLElement, item: HTMLElement, from?: number) {
  const slide = from !== undefined
  const right = item.offsetLeft > (from ?? 0)
  const values = { left: `${item.offsetLeft}px`, width: `${item.offsetWidth}px`, 'left-pace': slide ? (right ? 1 : LEAD) : 0, 'right-pace': slide ? (right ? LEAD : 1) : 0, shown: 1, item: 'transparent' }
  for (const [name, value] of Object.entries(values)) row.style.setProperty(`--thumb-${name}`, String(value))
  return item.offsetLeft
}

/** Keeps the thumb on the chosen item of a row, the one with [data-chosen]. The ref goes on the row. */
export function useThumb(chosen: unknown) {
  const row = useRef<HTMLDivElement>(null)
  const left = useRef<number>(undefined)
  const place = (jump: boolean) => {
    const item = row.current?.querySelector<HTMLElement>('[data-chosen]')
    if (!row.current || !item?.offsetWidth) return
    left.current = placeThumb(row.current, item, jump ? undefined : left.current)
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
