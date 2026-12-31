'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

/** Copies a text, or a promise of one. "result" is what to tell the person, for a moment. */
export function useCopy() {
  const t = useTranslations('copy')
  const [result, setResult] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setResult(''), 1600)
    return () => clearTimeout(timer)
  }, [result])

  async function copy(text: string | Promise<Blob>) {
    try {
      // Safari allows a write only during the click, so it gets the promise and not the loaded text.
      if (typeof text === 'string') await navigator.clipboard.writeText(text)
      else await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })])
      setResult(t('copied'))
    } catch {
      setResult(t('select'))
    }
  }

  return { result, copy }
}
