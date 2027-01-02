import { useEffect, useState, useSyncExternalStore } from 'react'

const KEY = 'docs-nav'
const listeners = new Set<() => void>()
let blocked = '' // stands in when the browser gives no storage

const read = () => { try { return localStorage.getItem(KEY) ?? '' } catch { return blocked } }
function write(ids: string[]) {
  blocked = ids.join()
  try { localStorage.setItem(KEY, blocked) } catch {}
  for (const listener of listeners) listener()
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** The open groups of the sidebar, remembered by the browser. The group of the page is open when the reader comes to it. */
export function useOpenGroups(current: string, pathname: string) {
  const stored = useSyncExternalStore(subscribe, read, () => '').split(',').filter(Boolean)
  const [arrived, setArrived] = useState<string>()
  useEffect(() => {
    write([...new Set([...read().split(',').filter(Boolean), current])])
    setArrived(pathname)
  }, [current, pathname])
  // Until the effect has run, and on the server, the group of the page is not in the store yet.
  return [arrived === pathname ? stored : [...new Set([...stored, current])], write] as const
}
