'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import { TemplateFrame } from '@/components/template-frame'
import { useAccent, usePageTheme } from '@/lib/use-theme'

const styles = stylex.create({
  picture: {
    display: 'grid',
    justifyItems: 'center',
    width: '100%',
    opacity: 0,
    transform: { default: null, ':is(li:hover *)': { default: 'scale(1.02)', '@media (prefers-reduced-motion: reduce)': 'none' } },
    transitionProperty: 'opacity, transform',
    transitionDuration: { default: 'var(--os-duration-base), var(--os-duration-slow)', '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  ready: { opacity: 1 },
})

/** Pages with dots that a script draws, or a list that it loads. The others look the same without one. */
const DRAWN = /\/(landing-hero|social-cover|run-history)$/
const SCRIPTS = /<script\b[\s\S]*?<\/script>|<link\b[^>]*\bas="script"[^>]*>/g

/** The pages that were shown before, without their scripts: starting React in each would hold up the scrolling. */
const pages = new Map<string, string>()

const PAUSE = 120
/** A page with its script holds up the page around it for longer. */
const LONG_PAUSE = 400

/** A moment when the page does not scroll and the browser has nothing else to do: a whole page takes longer than a frame. */
const rest = (pause: number) => new Promise<void>((resolve) => {
  const end = () => {
    removeEventListener('scroll', wait)
    if ('requestIdleCallback' in window) requestIdleCallback(() => resolve(), { timeout: 1000 })
    else resolve()
  }
  let timer = setTimeout(end, pause)
  const wait = () => {
    clearTimeout(timer)
    timer = setTimeout(end, pause)
  }
  addEventListener('scroll', wait, { passive: true })
})

let last: Promise<unknown> = Promise.resolve()
/** One page after the other. One that does not load leaves its tile empty. */
function inTurn(job: () => Promise<unknown>, pause: number) {
  last = last.then(() => rest(pause)).then(job).catch(() => {})
}

async function load(src: string) {
  const response = DRAWN.test(src) ? undefined : await fetch(src)
  if (response && !response.ok) throw new Error(`${src}: ${response.status}`)
  pages.set(src, response ? (await response.text()).replace(SCRIPTS, '') : '')
}

/** In the look of now from its first frame on. */
function inLook(html: string) {
  const { theme = 'dark', accent = 'mono' } = document.documentElement.dataset
  return html.replace('<html ', `<html data-theme="${theme}" data-accent="${accent}" `)
}

/** A whole page as a picture, in the theme and the accent of the site. */
export function PagePicture({ src, size }: { src: string, size: { width: number, height: number } }) {
  const [known] = useState(() => pages.has(src))
  const [html, setHtml] = useState(() => known ? inLook(pages.get(src)!) : undefined)
  const [ready, setReady] = useState(false)
  const theme = usePageTheme()
  const accent = useAccent()

  useEffect(() => {
    if (html !== undefined) return
    let current = true
    inTurn(async () => {
      if (!current) return
      if (!pages.has(src)) await load(src)
      if (current) setHtml(inLook(pages.get(src)!))
    }, DRAWN.test(src) ? LONG_PAUSE : PAUSE)
    return () => { current = false }
  }, [src, html])

  if (html === undefined) return null
  return (
    <div {...stylex.props(styles.picture, (ready || known) && styles.ready)}>
      <TemplateFrame {...(html ? { html } : { src })} title="" size={size} theme={theme} accent={html ? accent : undefined} onReady={() => setReady(true)} />
    </div>
  )
}
