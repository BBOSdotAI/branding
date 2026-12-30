'use client'

import { useServerInsertedHTML } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'
import { THEME_SCRIPT } from '@/lib/theme'
import { applyTheme } from '@/lib/use-theme'

/** Not a <script> in the layout: React warns about one that it renders in the browser. */
export function ThemeScript() {
  const inserted = useRef(false)
  useServerInsertedHTML(() => {
    if (inserted.current) return null
    inserted.current = true
    return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
  })
  // A change of language makes a new <html>, without the theme.
  useLayoutEffect(applyTheme, [])
  return null
}
