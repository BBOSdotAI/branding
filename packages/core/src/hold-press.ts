import type { PointerEvent } from 'react'

const SHOWN = 100

/** Keeps [data-pressed] for at least 100 ms, for pressStyles: a tap on a trackpad is over before the browser has painted :active. */
export function holdPress({ currentTarget: element, button }: PointerEvent<HTMLElement>) {
  if (button !== 0) return
  const start = performance.now()
  element.setAttribute('data-pressed', '')
  const stop = new AbortController()
  const release = () => {
    stop.abort()
    setTimeout(() => element.removeAttribute('data-pressed'), SHOWN - (performance.now() - start))
  }
  // On the window: the pointer can leave the button before it is let go.
  for (const type of ['pointerup', 'pointercancel', 'dragend']) window.addEventListener(type, release, { signal: stop.signal })
}
