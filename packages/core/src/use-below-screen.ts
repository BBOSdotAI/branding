import { useEffect, useState, type RefObject } from 'react'

/** True until the element is scrolled into view, and only for one that was entirely below the screen: what can be seen must not blink. */
export function useBelowScreen(ref: RefObject<Element | null>) {
  const [waiting, setWaiting] = useState(false)
  useEffect(() => {
    if (ref.current!.getBoundingClientRect().top < innerHeight) return
    setWaiting(true)
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setWaiting(false)
      observer.disconnect()
    })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [ref])
  return waiting
}
