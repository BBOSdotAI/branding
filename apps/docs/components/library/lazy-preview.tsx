'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentType, useEffect, useRef, useState } from 'react'
import { OPEN_POPUPS } from '@/components/library/open-popups'
import { TemplateFrame } from '@/components/template-frame'
import { PREVIEWS } from '@/generated/previews'

/** What a card shows: an example of a component, or a page of its own at the size it is made for. hug: as wide as it needs. bleed: wider than the card, which cuts it off. */
export type CardPreview = { slug: string, example: string, fit?: 'hug' | 'bleed' } | { src: string, size: { width: number, height: number } }

const styles = stylex.create({
  box: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'safe center', // of a taller example the top shows
    height: '248px',
    padding: '20px',
    overflow: 'hidden',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
  },
  center: { justifyItems: 'center' },
  example: { justifyContent: 'center' },
  bleed: { width: '480px' },
})

/** The real thing, loaded when the card comes near the screen. A picture only: nothing in it takes the keyboard or the pointer. */
export function LazyPreview({ preview }: { preview: CardPreview }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '200px' })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={box} inert {...stylex.props(styles.box, ('src' in preview || preview.fit === 'hug') && styles.center)}>
      {near && ('src' in preview ? <TemplateFrame src={preview.src} title="" size={preview.size} /> : OPEN_POPUPS[preview.slug] ? <div lang="en">{OPEN_POPUPS[preview.slug]}</div> : <Example {...preview} />)}
    </div>
  )
}

function Example({ slug, example, fit }: Extract<CardPreview, { slug: string }>) {
  const [Shown, setShown] = useState<ComponentType>()

  useEffect(() => {
    let current = true
    // A preview that does not load leaves its box empty: the name and the link are still there.
    PREVIEWS[slug]().then((module) => { if (current) setShown(() => (module as Record<string, ComponentType>)[example]) }, () => {})
    return () => { current = false }
  }, [slug, example])

  return <div className={`preview ${stylex.props(styles.example, fit === 'bleed' && styles.bleed).className}`}>{Shown && <Shown />}</div>
}
