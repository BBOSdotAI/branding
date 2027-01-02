'use client'

import { useLayoutEffect, useRef } from 'react'

const NEAR = 200
/** The page stands still until the new list is there, so it waits no longer than this. */
const PATIENCE = 600

/** The ref goes on the part with the sticky bar and the cards. morph() makes the cards that stay run to their new place once the address has changed. */
export function useCardsMorph(address: string) {
  const root = useRef<HTMLDivElement>(null)
  const arrived = useRef<() => void>(undefined)
  const named = useRef<HTMLElement[]>([])
  const latest = useRef<ViewTransition>(undefined)

  useLayoutEffect(() => {
    arrived.current?.()
    arrived.current = undefined
  }, [address])

  /** A new list starts at its top, under the bar. */
  function toTop() {
    const bar = document.querySelector('header')!.offsetHeight
    const { top } = root.current!.getBoundingClientRect()
    if (top < bar) window.scrollBy({ top: top - bar, behavior: 'instant' })
  }

  function unname() {
    for (const { style } of named.current) for (const property of ['view-transition-name', 'view-transition-class']) style.removeProperty(property)
    named.current = []
  }

  function name() {
    unname()
    const add = (element: HTMLElement, name: string, look: string) => {
      element.style.setProperty('view-transition-name', name)
      element.style.setProperty('view-transition-class', look)
      named.current.push(element)
    }
    for (const element of root.current!.querySelectorAll<HTMLElement>('[data-item]')) {
      const { top, bottom } = element.getBoundingClientRect()
      if (bottom > -NEAR && top < innerHeight + NEAR) add(element, `item-${element.dataset.item!.replace('/', '-')}`, 'library-item')
    }
    add(document.querySelector('header')!, 'site-header', 'library-bar')
    // The whole bar, or on a narrow screen the part of it that stays in view.
    const bar = [...root.current!.querySelectorAll<HTMLElement>('[data-bar]')].find((bar) => bar.getClientRects().length)
    if (bar) add(bar, 'library-deck', 'library-bar')
  }

  return {
    root,
    morph(change: () => void) {
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        arrived.current = toTop
        return change()
      }
      name()
      const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
        const land = () => { toTop(); name(); resolve() }
        arrived.current = land
        change()
        setTimeout(() => {
          if (arrived.current === land) arrived.current = toTop // it comes late, without the run
          resolve()
        }, PATIENCE)
      }))
      latest.current = transition
      transition.ready.catch(() => {}) // the browser skipped it: the page has already changed
      transition.finished.catch(() => {}).then(() => { if (latest.current === transition) unname() })
    },
  }
}
