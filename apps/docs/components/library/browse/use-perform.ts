import { type RefObject, useEffect, useState } from 'react'
import { mayPlay, PLAYS } from '@/components/library/browse/perform/plays'
import { TURNS } from '@/components/library/browse/perform/turns'

const FIRST = 260
const AGAIN = 2400

/** While the pointer is over a card its component shows its own motion, until the person presses or types. Gives the number of times, for TURNS. */
export function usePerform(over: boolean, slug: string | undefined, box: RefObject<HTMLElement | null>) {
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    if (!over || !slug || !(PLAYS[slug] || TURNS[slug]) || !mayPlay()) return
    let stopPlay: (() => void) | void
    let timer = setTimeout(function perform() {
      timer = setTimeout(perform, AGAIN)
      // Not loaded yet.
      if (!box.current?.querySelector('.preview > *, [lang] > *')) return
      setTurn((turn) => turn + 1)
      stopPlay = PLAYS[slug]?.(box.current)
    }, FIRST)
    const stop = () => {
      clearTimeout(timer)
      stopPlay?.()
      stopPlay = undefined
      setTurn(0)
    }
    // Before the component hears it: a field that types by itself is empty when the person begins.
    addEventListener('pointerdown', stop, true)
    addEventListener('keydown', stop, true)
    return () => {
      stop()
      removeEventListener('pointerdown', stop, true)
      removeEventListener('keydown', stop, true)
    }
  }, [over, slug, box])

  return turn
}
