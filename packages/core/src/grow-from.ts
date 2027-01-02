import { useCallback, useRef } from 'react'

/** Makes popupStyles.modal start as the button that opened it, with its place, size, corners and colour, and go back into it. */
function growFrom(popup: HTMLElement, trigger: Element | null) {
  const from = trigger?.getBoundingClientRect()
  if (!trigger || !from?.width) return
  // Measured without a transition, or it would run from the plain start to this one.
  popup.style.transition = 'none'
  popup.style.translate = 'none'
  const to = popup.getBoundingClientRect()
  popup.style.translate = ''
  // A sheet at the bottom of a phone slides up instead.
  if (to.width >= document.documentElement.clientWidth) {
    popup.style.transition = ''
    return
  }
  const { borderRadius, backgroundColor } = getComputedStyle(trigger)
  const round = Math.min(parseFloat(borderRadius) || 0, from.height / 2)
  popup.style.setProperty('--grow-away', `${from.x + from.width / 2 - to.x - to.width / 2}px ${from.y + from.height / 2 - to.y - to.height / 2}px`)
  popup.style.setProperty('--grow-clip', `inset(calc(50% - ${from.height / 2}px) calc(50% - ${from.width / 2}px) round ${round}px)`)
  if (backgroundColor !== 'rgba(0, 0, 0, 0)') popup.style.setProperty('--grow-color', backgroundColor)
  popup.getBoundingClientRect()
  popup.style.transition = ''
}

/** The refs of the trigger and the popup. Without a trigger it grows from the button that has the focus. */
export function useGrowFrom() {
  const trigger = useRef<HTMLButtonElement>(null)
  const popup = useCallback((element: HTMLElement | null) => {
    const focused = document.activeElement
    if (element) growFrom(element, trigger.current ?? (focused?.matches('button, a') ? focused : null))
  }, [])
  return { trigger, popup }
}
