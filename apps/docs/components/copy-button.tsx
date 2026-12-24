'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { shared } from '@/components/shared-styles'

type CopyButtonProps = {
  /** What is copied, for screen readers, when several buttons on a page have the same label. */
  name?: string
  label?: string
} & ({ text: string, src?: undefined } | { src: string, text?: undefined })

/** src is the address of a file: it is loaded on click, so its text does not weigh on the page. */
export function CopyButton({ text, src, name, label }: CopyButtonProps) {
  const t = useTranslations('copy')
  const [result, setResult] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setResult(''), 1600)
    return () => clearTimeout(timer)
  }, [result])

  async function copy() {
    try {
      // Safari allows a write only during the click, so it gets the promise and not the loaded text.
      if (src) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': loadText(src) })])
      else await navigator.clipboard.writeText(text!)
      setResult(t('copied'))
    } catch {
      setResult(t('select'))
    }
  }

  const shown = result || label || t('copy')
  return (
    <>
      <Button variant={src ? 'secondary' : 'ghost'} aria-label={name ? `${shown}: ${name}` : undefined} onClick={copy}>{shown}</Button>
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}

async function loadText(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`${src}: ${response.status}`)
  return new Blob([await response.text()], { type: 'text/plain' })
}
