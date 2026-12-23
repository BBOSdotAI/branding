'use client'

import { useEffect, useRef } from 'react'

/** A whole page, scaled down to fit. It is a picture: open the page to use it. */
export function TemplatePreview({ src, title, width, height }: { src: string, title: string, width: number, height: number }) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const { style } = frame.current! // the observer reports once more after React has removed the frame
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const scale = Math.min(contentRect.width / width, contentRect.height / height)
      style.scale = String(scale)
      style.visibility = 'visible'
    })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [width, height])

  return (
    <div ref={box} className="relative aspect-16/10 overflow-hidden border-b border-os-border" inert>
      {/* Hidden until it is scaled: at full size it would show only a corner of the page. */}
      <iframe ref={frame} className="invisible absolute top-1/2 left-1/2 max-w-none -translate-1/2 border-0" src={src} title={title} width={width} height={height} loading="lazy" />
    </div>
  )
}
