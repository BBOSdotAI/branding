'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

type CopyButtonProps = {
  label?: string
  /** What is copied, for screen readers, when several buttons on the page have the same label. */
  name?: string
} & ({ text: string, src?: undefined } | { src: string, text?: undefined })

/** src is the address of a file: it is loaded on click, so its text does not weigh on the page. */
export function CopyButton({ text, src, label, name }: CopyButtonProps) {
  const t = useTranslations('copy')
  const lang = useLocale() // the button also stands inside English text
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
      setResult(t(src ? 'failed' : 'select'))
    }
  }

  const shown = result || label || t('copy')
  return (
    <>
      <Button lang={lang} className="px-4" variant="outline" size="lg" aria-label={name && `${shown} ${name}`} onClick={copy}>{shown}</Button>
      <span lang={lang} className="os-visually-hidden" role="status">{result}</span>
    </>
  )
}

async function loadText(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`${src}: ${response.status}`)
  return new Blob([await response.text()], { type: 'text/plain' })
}
