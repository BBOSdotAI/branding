'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { heroEntrance, revealOnScroll } from '@/88os/scroll-motion.js'
import { KitPreview } from '@/components/kit/kit-preview'
import { Button } from '@/components/ui/button'

/** For data-enter and data-reveal. It plays on click: on load, the text would show, go away and come back while GSAP arrives. */
export function EntrancePreview({ html }: { html: string }) {
  const t = useTranslations('components')
  const root = useRef<HTMLDivElement>(null)
  const stop = useRef(() => {})
  useEffect(() => () => stop.current(), [])

  async function play() {
    const { gsap } = await import('gsap')
    if (!root.current) return // the visitor left while GSAP was loading
    stop.current()
    const cleanups = [heroEntrance(gsap, root.current), revealOnScroll(gsap, root.current)]
    stop.current = () => cleanups.forEach((cleanup) => cleanup())
  }

  return (
    <div ref={root} className="grid gap-4">
      <KitPreview html={html} />
      <Button className="justify-self-start px-4 motion-reduce:hidden" variant="outline" size="lg" onClick={play}>{t('play')}</Button>
    </div>
  )
}
