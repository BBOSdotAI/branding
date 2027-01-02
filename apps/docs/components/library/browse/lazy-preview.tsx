'use client'

import * as stylex from '@stylexjs/stylex'
import { type ComponentType, type ReactElement, type Ref, useEffect, useRef, useState } from 'react'
import { OPEN_POPUPS } from '@/components/library/browse/open-popups'
import { PagePicture } from '@/components/library/browse/page-picture'
import { TURNS } from '@/components/library/browse/perform/turns'
import { PREVIEWS } from '@/generated/previews'

/** What a card shows: an example of a component, or a page of its own at the size it is made for. hug: as wide as it needs. bleed: wider than the card, which cuts it off. wide: over the whole card, however wide that is. */
export type CardPreview = { slug: string, example: string, fit?: 'hug' | 'bleed' | 'wide' } | { src: string, size: { width: number, height: number } }

const styles = stylex.create({
  box: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'safe center', // of a taller example the top shows
    minHeight: 0,
    height: '100%',
    paddingTop: '20px',
    paddingInline: '20px',
    overflow: 'hidden',
    maskImage: 'linear-gradient(black calc(100% - 20px), transparent)',
  },
  example: { justifyContent: 'center', width: '100%', maxWidth: '400px' },
  bleed: { justifySelf: 'start', width: '480px', maxWidth: 'none' },
  wide: { maxWidth: 'none' },
  hug: { width: 'auto' },
  inner: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'center', width: '100%' },
  popup: { width: '100%' },
})

/** What was on the screen before. It is there at once when its card comes back or moves to another list. */
const seen = new Set<string>()
const modules = new Map<string, Record<string, ComponentType>>()

const nameOf = (preview: CardPreview) => ('src' in preview ? preview.src : preview.slug)

/** Something in it reacts to a press. The pages and the popups are pictures. */
export const isLive = (preview: CardPreview) => !('src' in preview) && !OPEN_POPUPS[preview.slug]

type LazyPreviewProps = {
  preview: CardPreview
  /** The pointer can use it. Otherwise it is a picture, and never a stop for the keyboard. */
  live?: boolean
  /** How often it has shown its motion. */
  turn?: number
  ref?: Ref<HTMLDivElement>
}

/** The real thing, loaded when the card comes near the screen. */
export function LazyPreview({ preview, live = false, turn = 0, ref }: LazyPreviewProps) {
  const inner = useRef<HTMLDivElement>(null)
  const name = nameOf(preview)
  const [near, setNear] = useState(() => seen.has(name))

  useEffect(() => {
    if (near) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.add(name)
      setNear(true)
    }, { rootMargin: 'src' in preview ? '1400px' : '400px' })
    observer.observe(inner.current!)
    return () => observer.disconnect()
  }, [near, name, preview])

  return (
    <div ref={ref} inert={!live} {...stylex.props(styles.box)}>
      <div ref={inner} {...stylex.props(styles.inner)}>
        {near && ('src' in preview ? <PagePicture src={preview.src} size={preview.size} /> : OPEN_POPUPS[preview.slug] ? <div lang="en" {...stylex.props(styles.popup)}>{OPEN_POPUPS[preview.slug]}</div> : <Example {...preview} turn={turn} />)}
      </div>
    </div>
  )
}

function Example({ slug, example, fit, turn }: Extract<CardPreview, { slug: string }> & { turn: number }) {
  const [Shown, setShown] = useState(() => modules.get(slug)?.[example])

  useEffect(() => {
    if (Shown) return
    let current = true
    // A preview that does not load leaves its box empty: the name and the link are still there.
    PREVIEWS[slug]().then((loaded) => {
      modules.set(slug, loaded as Record<string, ComponentType>)
      if (current) setShown(() => (loaded as Record<string, ComponentType>)[example])
    }, () => {})
    return () => { current = false }
  }, [slug, example, Shown])

  return (
    <div className={`preview ${stylex.props(styles.example, fit && styles[fit]).className}`}>
      {Shown && (TURNS[slug] ? <Turned slug={slug} Shown={Shown} turn={turn} /> : <Shown />)}
    </div>
  )
}

/** The examples are functions without hooks, so their element can be read and given other props. */
function Turned({ slug, Shown, turn }: { slug: string, Shown: ComponentType, turn: number }) {
  return TURNS[slug]((Shown as () => ReactElement<Record<string, never>>)(), turn)
}
