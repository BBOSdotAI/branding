'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { shared } from '@/components/shared-styles'

/** name: what is copied, for screen readers, as every button on the page has the same label. */
export function CopyButton({ text, name }: { text: string, name: string }) {
  const t = useTranslations('copy')
  const [result, setResult] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setResult(''), 1600)
    return () => clearTimeout(timer)
  }, [result])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setResult(t('copied'))
    } catch {
      setResult(t('select'))
    }
  }

  const shown = result || t('copy')
  return (
    <>
      <Button variant="ghost" aria-label={`${shown}: ${name}`} onClick={copy}>{shown}</Button>
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}
