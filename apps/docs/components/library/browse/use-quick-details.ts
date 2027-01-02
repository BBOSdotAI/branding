import { type Locale, useLocale } from 'next-intl'
import { useEffect, useState } from 'react'
import type { LibraryDetails } from '@/app/[locale]/library-details/route'
import { getPathname } from '@/i18n/navigation'

const loads = new Map<string, Promise<LibraryDetails>>()

/** Once for each language. A load that failed is tried again the next time. */
function load(locale: Locale) {
  let details = loads.get(locale)
  if (!details) {
    details = fetch(getPathname({ locale, href: '/library-details' })).then((response) => {
      if (!response.ok) throw new Error(`${response.status}`)
      return response.json()
    })
    details.catch(() => loads.delete(locale))
    loads.set(locale, details)
  }
  return details
}

/** undefined while they load, null when they did not. */
export function useQuickDetails(open: boolean) {
  const locale = useLocale()
  const [details, setDetails] = useState<LibraryDetails | null>()

  useEffect(() => {
    // The pointer is over a card: the next thing can be a quick look.
    const early = ({ target }: Event) => {
      if (!(target instanceof Element) || !target.closest('[data-item]')) return
      load(locale).catch(() => {})
      stop()
    }
    const stop = () => { for (const event of ['pointerover', 'focusin']) document.removeEventListener(event, early) }
    for (const event of ['pointerover', 'focusin']) document.addEventListener(event, early, { passive: true })
    return stop
  }, [locale])

  useEffect(() => {
    if (!open || details) return
    let current = true
    setDetails(undefined)
    load(locale).then((loaded) => { if (current) setDetails(loaded) }, () => { if (current) setDetails(null) })
    return () => { current = false }
  }, [open, locale])

  return details
}
