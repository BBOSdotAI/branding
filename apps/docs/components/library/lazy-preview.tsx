'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentType, useEffect, useRef, useState } from 'react'
import { TemplateFrame } from '@/components/template-frame'
import { PREVIEWS } from '@/generated/previews'

/** What a card shows: an example of a component, or a page of its own at the size it is made for. */
export type CardPreview = { slug: string, example: string } | { src: string, size: { width: number, height: number } }

const styles = stylex.create({
  box: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'center',
    height: '176px',
    padding: 'var(--os-space-4)',
    overflow: 'hidden',
    borderBottomWidth: 'var(--os-stroke)',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--os-border)',
    backgroundColor: 'var(--os-bg)',
  },
  // Its top shows, not its middle.
  page: { alignContent: 'start', justifyItems: 'center', padding: 0 },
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
    <div ref={box} inert {...stylex.props(styles.box, 'src' in preview && styles.page)}>
      {near && ('src' in preview ? <TemplateFrame src={preview.src} title="" size={preview.size} /> : <Example {...preview} />)}
    </div>
  )
}

function Example({ slug, example }: { slug: string, example: string }) {
  const [Shown, setShown] = useState<ComponentType>()

  useEffect(() => {
    let current = true
    // A preview that does not load leaves its box empty: the name and the link are still there.
    PREVIEWS[slug]().then((module) => { if (current) setShown(() => (module as Record<string, ComponentType>)[example]) }, () => {})
    return () => { current = false }
  }, [slug, example])

  return <div className="preview">{Shown && <Shown />}</div>
}
