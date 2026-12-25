'use client'

import type { ComponentProps, FocusEvent } from 'react'

/** The frame of a table with a pinned column. */
export function PinnedFrame({ onFocus, ...props }: ComponentProps<'div'>) {
  // The browser takes what is under the pinned column for visible, so it does not scroll to it on focus.
  function reveal(event: FocusEvent<HTMLDivElement>) {
    onFocus?.(event)
    const frame = event.currentTarget
    const pinned = frame.querySelector('th')
    if (!pinned || event.target === frame || event.target.closest('[data-pinned]')) return
    const covered = pinned.getBoundingClientRect().right - event.target.getBoundingClientRect().left
    if (covered > 0) frame.scrollLeft -= covered
  }
  return <div {...props} onFocus={reveal} />
}
