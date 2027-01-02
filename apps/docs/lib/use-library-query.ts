'use client'

import { useSearchParams } from 'next/navigation'
import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { NO_QUERY, type Query, readQuery, writeQuery } from '@/lib/library-query'

/** Safari refuses more than 100 changes of the address in 30 seconds. */
const TYPING_PAUSE = 350

export type LibraryQuery = {
  /** What is shown. */
  query: Query
  /** What is in the search box: at once, where the query may come a moment later. */
  text: string
  type: (text: string) => void
  /** A choice: the Back button goes to the one before. */
  choose: (change: Partial<Query> | ((now: Query) => Partial<Query>)) => void
  /** The query without its topics, for the address of another kind. */
  carried: string
}

/** The library without the script, and until it knows the address. */
export const STILL: LibraryQuery = { query: NO_QUERY, text: '', type: () => {}, choose: () => {}, carried: '' }

/** The query is the one of the address, so a link shows the same to everyone. Only the words that are being typed are ahead of it. */
export function useLibraryQuery(groups: readonly string[]): LibraryQuery {
  const params = useSearchParams()
  const search = params.toString()
  const [text, setText] = useState(params.get('q') ?? '')
  const latest = useRef(text)
  const written = useRef<string>(undefined)
  const timer = useRef<number>(undefined)

  useLayoutEffect(() => {
    // More may have been typed since these words went to the address.
    if (written.current === search) { written.current = undefined; return }
    clearTimeout(timer.current)
    latest.current = params.get('q') ?? ''
    setText(latest.current)
  }, [search, params])
  useEffect(() => () => clearTimeout(timer.current), [])

  function write(query: Query, how: 'pushState' | 'replaceState') {
    const now = window.location.search
    const next = writeQuery(query, now)
    if (next === writeQuery(readQuery(new URLSearchParams(now), groups), now)) return
    if (how === 'replaceState') written.current = new URLSearchParams(next).toString()
    window.history[how](null, '', next || window.location.pathname)
  }

  const current = (): Query => ({ ...readQuery(new URLSearchParams(window.location.search), groups), q: latest.current })

  const words = useDeferredValue(text)
  const query = useMemo(() => ({ ...readQuery(new URLSearchParams(search), groups), q: words }), [search, groups, words])
  return {
    query,
    text,
    type(text) {
      latest.current = text
      setText(text)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => write(current(), 'replaceState'), TYPING_PAUSE)
    },
    choose(change) {
      clearTimeout(timer.current)
      const now = current()
      write({ ...now, ...(typeof change === 'function' ? change(now) : change) }, 'pushState')
    },
    carried: writeQuery({ ...query, q: text, groups: [] }, search),
  }
}
