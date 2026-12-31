'use client'

import { type ComponentProps, useRef } from 'react'
import { useHomeMotion } from './use-home-motion.ts'

/** The section of the tiles, which come up as the page scrolls to them. */
export function TilesMotion(props: ComponentProps<'section'>) {
  const section = useRef<HTMLElement>(null)
  useHomeMotion((motion) => motion.raiseTiles(section.current!))
  return <section {...props} ref={section} />
}
