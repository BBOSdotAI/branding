'use client'

import { useCallback } from 'react'
import { useGlide } from '../../../packages/core/src/use-glide.ts'

/** The ref of a list whose links or buttons share one highlight, "shared.glide". It follows the mouse and the keyboard, as in Menu. */
export function useRowGlide() {
  const glide = useGlide()
  return useCallback((list: HTMLElement | null) => {
    if (!list) return
    const mark = (row?: Element | null) => {
      for (const other of list.querySelectorAll('[data-highlighted]')) if (other !== row) other.removeAttribute('data-highlighted')
      row?.setAttribute('data-highlighted', '')
    }
    const rowOf = (event: Event) => (event.target as Element).closest('a, button')
    const over = (event: PointerEvent) => { if (event.pointerType === 'mouse') mark(rowOf(event)) }
    const focus = (event: FocusEvent) => { if (rowOf(event)?.matches(':focus-visible')) mark(rowOf(event)) }
    const off = () => mark()
    list.addEventListener('pointerover', over)
    list.addEventListener('focusin', focus)
    for (const type of ['pointerleave', 'focusout']) list.addEventListener(type, off)
    const stop = glide(list)
    return () => {
      stop?.()
      list.removeEventListener('pointerover', over)
      list.removeEventListener('focusin', focus)
      for (const type of ['pointerleave', 'focusout']) list.removeEventListener(type, off)
    }
  }, [glide])
}
