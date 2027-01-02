'use client'

import * as stylex from '@stylexjs/stylex'
import { useCallback, useEffect, useRef, useState } from 'react'
import { copyLook, LOOK } from '@/lib/page-look'

const frame = { borderWidth: 0, borderRadius: 'var(--os-radius)', boxShadow: 'var(--os-shadow-card)' } as const

const styles = stylex.create({
  screen: { ...frame, display: 'block', width: '100%', height: '720px' },
  fill: { height: '100%' },
  narrow: (width: number) => ({ maxWidth: `${width}px`, marginInline: 'auto' }),
  picture: { ...frame, position: 'relative', width: '100%', overflow: 'hidden' },
  scaled: { position: 'absolute', top: 0, left: 0, borderWidth: 0, transformOrigin: '0 0' },
  // Half of the real size at most: larger adds nothing.
  size: (width: number, height: number) => ({ maxWidth: `${width / 2}px`, aspectRatio: `${width} / ${height}` }),
  scale: (width: number, height: number, scale: number) => ({ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }),
})

type TemplateFrameProps = {
  title: string
  size?: { width: number, height: number }
  maxWidth?: number
  /** As high as the box around it. */
  fill?: boolean
  theme?: 'dark' | 'light'
  /** Takes the style and the colours of the page around it. Only for a page without its scripts: the others read them themselves. */
  follow?: boolean
  onReady?: () => void
} & ({ src: string, html?: undefined } | { /** The page itself, in place of its address. */ html: string, src?: undefined })

/** A preview page in a frame of its own: its media queries and styles see only itself. */
export function TemplateFrame({ src, html, title, size, maxWidth, fill, theme, follow, onReady }: TemplateFrameProps) {
  const box = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    if (!size) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / size.width))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [size])

  // On the page inside and not in its address: a change keeps what was typed there.
  const setLook = useCallback(() => {
    const root = page.current?.contentDocument?.documentElement
    if (root && theme) root.dataset.theme = theme
    if (root && follow) copyLook(root)
  }, [theme, follow])
  useEffect(() => {
    setLook()
    if (!follow) return
    const observer = new MutationObserver(setLook)
    observer.observe(document.documentElement, { attributeFilter: LOOK })
    return () => observer.disconnect()
  }, [setLook, follow])

  const ready = () => {
    setLook()
    onReady?.()
  }
  const shared = { ref: page, src, srcDoc: html, title, onLoad: ready }
  if (!size) return <iframe {...shared} {...stylex.props(styles.screen, fill && styles.fill, maxWidth !== undefined && styles.narrow(maxWidth))} />
  return (
    <div ref={box} {...stylex.props(styles.picture, styles.size(size.width, size.height))}>
      <iframe {...shared} {...stylex.props(styles.scaled, styles.scale(size.width, size.height, scale))} />
    </div>
  )
}
