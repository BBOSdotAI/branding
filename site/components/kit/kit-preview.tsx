'use client'

import { useEffect, useRef, type MouseEvent } from 'react'
import { initParticleFields } from '@/components/88os/particle-field.js'

/** Sample links point nowhere, so they must not change the address. */
function stopSampleLink(event: MouseEvent) {
  if ((event.target as Element).closest('a')) event.preventDefault()
}

/** Shows markup of the kit. html comes from files of this repo only, never from a visitor. */
export function KitPreview({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => initParticleFields(root.current!), [])
  return <div ref={root} className="grid min-w-0 grid-cols-1 gap-2 *:[.os-btn]:justify-self-start" onClick={stopSampleLink} dangerouslySetInnerHTML={{ __html: html }} />
}
