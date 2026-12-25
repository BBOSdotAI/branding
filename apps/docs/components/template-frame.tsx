'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useRef, useState } from 'react'

const frame = {
  borderWidth: 'var(--os-stroke)',
  borderStyle: 'solid',
  borderColor: 'var(--os-border)',
  borderRadius: 'var(--os-radius)',
} as const

const styles = stylex.create({
  screen: { ...frame, display: 'block', width: '100%', height: '720px' },
  phone: { maxWidth: '390px' },
  picture: { ...frame, position: 'relative', width: '100%', overflow: 'hidden' },
  scaled: { position: 'absolute', top: 0, left: 0, borderWidth: 0, transformOrigin: '0 0' },
  // Half of the real size at most: larger adds nothing.
  size: (width: number, height: number) => ({ maxWidth: `${width / 2}px`, aspectRatio: `${width} / ${height}` }),
  scale: (width: number, height: number, scale: number) => ({ width: `${width}px`, height: `${height}px`, transform: `scale(${scale})` }),
})

/** A preview page in a frame of its own: its media queries and styles see only itself. */
export function TemplateFrame({ src, title, size, phone }: { src: string, title: string, size?: { width: number, height: number }, phone?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    if (!size) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / size.width))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [size])

  if (!size) return <iframe src={src} title={title} {...stylex.props(styles.screen, phone && styles.phone)} />
  return (
    <div ref={box} {...stylex.props(styles.picture, styles.size(size.width, size.height))}>
      <iframe src={src} title={title} {...stylex.props(styles.scaled, styles.scale(size.width, size.height, scale))} />
    </div>
  )
}
