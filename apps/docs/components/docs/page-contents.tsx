'use client'

import * as stylex from '@stylexjs/stylex'
import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import type { Heading } from '@/lib/docs-text'
import { contentsStyles as styles } from './page-contents-styles.ts'

/** The line that a heading passes to become the part in view. It sinks to the end of the screen at the end of the page, so that the last parts pass it too. */
const readingLine = () => {
  const left = document.documentElement.scrollHeight - innerHeight - scrollY
  return 140 + (innerHeight - 140) * Math.max(0, 1 - left / innerHeight)
}

/** The parts of a page: in a column of its own when there is room, or else behind a button above the text. */
export function PageContents({ headings }: { headings: Heading[] }) {
  const t = useTranslations('docs')
  const [here, setHere] = useState(headings[0].id)
  const [open, setOpen] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  const chosen = useRef<string>(undefined)

  useEffect(() => {
    const look = () => {
      const line = readingLine()
      const passed = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line)
      setHere(chosen.current ?? (passed.at(-1) ?? headings[0]).id)
    }
    // A link to a part near the end cannot bring it to the top. It stays marked until the reader scrolls.
    const release = () => { chosen.current = undefined }
    look()
    for (const type of ['scroll', 'resize']) addEventListener(type, look, { passive: true })
    for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, release, { passive: true })
    return () => {
      for (const type of ['scroll', 'resize']) removeEventListener(type, look)
      for (const type of ['wheel', 'touchmove', 'keydown']) removeEventListener(type, release)
    }
  }, [headings])

  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>('[aria-current]')
    if (!list.current || !link) return
    list.current.style.setProperty('--mark-top', `${link.offsetTop}px`)
    list.current.style.setProperty('--mark-height', `${link.offsetHeight}px`)
    if (list.current.scrollHeight > list.current.clientHeight) list.current.scrollTop = link.offsetTop - list.current.clientHeight / 2
  }, [here, open])

  return (
    <nav aria-label={t('onThisPage')} {...stylex.props(styles.nav)}>
      <p aria-hidden {...stylex.props(styles.title)}>{t('onThisPage')}</p>
      <button type="button" aria-expanded={open} aria-controls="page-contents" onClick={() => setOpen(!open)} {...stylex.props(styles.toggle)}>
        {t('onThisPage')}
        <ChevronDown size={14} aria-hidden {...stylex.props(styles.arrow, open && styles.turned)} />
      </button>
      <ul ref={list} id="page-contents" {...stylex.props(styles.list, open && styles.open)}>
        {headings.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === here ? 'location' : undefined} onClick={() => { chosen.current = id; setHere(id); setOpen(false) }} {...stylex.props(styles.link)}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
