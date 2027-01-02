import { useLayoutEffect } from 'react'

/** The card or the row of an item in the page. */
export const placeOf = (id: string) => document.querySelector<HTMLElement>(`[data-item="${CSS.escape(id)}"]`)

/** Where the focus goes back to: the quick look button. The last one, because an example before it can open a dialog of its own. */
export const openerOf = (id: string) => [...placeOf(id)?.querySelectorAll<HTMLElement>('button[aria-haspopup=dialog]') ?? []].at(-1)

/** Says where the closed quick look is: on the card, with its size and corners. Without a card it only gets a little smaller. */
export function shutInto(popup: HTMLElement, place: HTMLElement | null) {
  const from = place?.getBoundingClientRect()
  if (!place || !from?.width) {
    for (const name of ['--quick-away', '--quick-clip']) popup.style.removeProperty(name)
    return
  }
  // Without the transition, or it would be measured on its way.
  popup.style.transition = 'none'
  popup.style.translate = 'none'
  const to = popup.getBoundingClientRect()
  popup.style.translate = ''
  const round = Math.min(parseFloat(getComputedStyle(place).borderRadius) || 12, from.height / 2)
  popup.style.setProperty('--quick-away', `${from.x + from.width / 2 - to.x - to.width / 2}px ${from.y + from.height / 2 - to.y - to.height / 2}px`)
  popup.style.setProperty('--quick-clip', `inset(calc(50% - ${from.height / 2}px) calc(50% - ${from.width / 2}px) round ${round}px)`)
  popup.getBoundingClientRect()
  popup.style.transition = ''
}

/** Keeps the page where it is for the reader. A script can still scroll it, to bring a card into view. */
export function useStillPage(still: boolean) {
  useLayoutEffect(() => {
    if (!still) return
    const { style, clientWidth } = document.documentElement
    style.paddingInlineEnd = `${window.innerWidth - clientWidth}px`
    style.overflow = 'hidden'
    return () => { style.paddingInlineEnd = style.overflow = '' }
  }, [still])
}
