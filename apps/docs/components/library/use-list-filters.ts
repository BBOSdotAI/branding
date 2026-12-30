import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const KEYS = ['q', 'kind', 'group'] as const
export type ListFilters = Record<(typeof KEYS)[number], string>

const read = (params: { get: (key: string) => string | null }) => Object.fromEntries(KEYS.map((key) => [key, params.get(key) ?? ''])) as ListFilters

/** The filters of a list, kept in the address so that a filtered list can be shared. */
export function useListFilters() {
  const params = useSearchParams()
  const [filters, setFilters] = useState(() => read(params))

  // A link or the Back button changed the address. While someone types, the router is behind it: those older values are left out.
  useEffect(() => {
    if (params.toString() === new URLSearchParams(window.location.search).toString()) setFilters(read(params))
  }, [params])

  function change(part: Partial<ListFilters>) {
    const next = { ...filters, ...part }
    const query = new URLSearchParams(window.location.search)
    for (const key of KEYS) {
      if (next[key]) query.set(key, next[key])
      else query.delete(key)
    }
    setFilters(next)
    window.history.replaceState(null, '', query.size ? `?${query}` : window.location.pathname)
  }

  return [filters, change] as const
}
