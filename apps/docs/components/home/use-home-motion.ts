import { useLocale } from 'next-intl'
import { useEffect, useEffectEvent } from 'react'

type Motion = typeof import('./home-motion.ts')

/** GSAP comes after the first paint, and only for people who want motion. */
export function useHomeMotion(start: (motion: Motion) => () => void) {
  const run = useEffectEvent(start)
  const locale = useLocale()
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let gone = false
    let stop: (() => void) | undefined
    import('./home-motion.ts').then((motion) => { if (!gone) stop = run(motion) }, () => {}) // without it the page only stands still
    return () => {
      gone = true
      stop?.()
    }
  }, [locale])
}
