import { useCallback } from 'react'

const FADE = 150
const LEAD = 'var(--os-lead)'

/**
 * Follows the row with [data-highlighted], by the mouse and by the keys, for popupStyles.glide to draw one highlight that slides.
 * The ref goes on the list of the rows, or on an element around it.
 */
export function useGlide() {
  return useCallback((list: HTMLElement | null) => {
    if (!list) return
    let shown = false
    let top = 0
    let left = -Infinity
    const place = (jump: boolean) => {
      const row = list.querySelector<HTMLElement>('[data-highlighted]')
      if (!row && shown) left = performance.now()
      // Between two groups no row has the pointer for a moment. Later than that there is nothing to slide from.
      const slide = !jump && (shown || performance.now() - left < FADE)
      shown = Boolean(row)
      list.style.setProperty('--glide-shown', row ? '1' : '0')
      if (!row) return
      // The edge in front is quick, the edge behind is slow. 0: no slide.
      const down = row.offsetTop >= top
      top = row.offsetTop
      list.style.setProperty('--glide-top-pace', slide ? (down ? '1' : LEAD) : '0')
      list.style.setProperty('--glide-bottom-pace', slide ? (down ? LEAD : '1') : '0')
      list.style.setProperty('--glide-top', `${row.offsetTop}px`)
      list.style.setProperty('--glide-height', `${row.offsetHeight}px`)
    }
    place(true)
    // Other rows, such as after a search: a slide from a row that is gone would make the list scroll.
    const rows = new MutationObserver((changes) => place(changes.some(({ type }) => type === 'childList')))
    rows.observe(list, { subtree: true, childList: true, attributeFilter: ['data-highlighted'] })
    const resized = () => place(true)
    window.addEventListener('resize', resized)
    return () => {
      rows.disconnect()
      window.removeEventListener('resize', resized)
    }
  }, [])
}
