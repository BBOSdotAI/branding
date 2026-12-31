'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { useCopy } from '@/lib/use-copy'

type CopyButtonProps = {
  /** What is copied, for screen readers, when several buttons on a page have the same label. */
  name?: string
  label?: string
} & ({ text: string, src?: undefined } | { src: string, text?: undefined })

/** src is the address of a file: it is loaded on click, so its text does not weigh on the page. */
export function CopyButton({ text, src, name, label }: CopyButtonProps) {
  const t = useTranslations('copy')
  const { result, copy } = useCopy()
  const shown = result || label || t('copy')
  return (
    <>
      <Button variant={src ? 'secondary' : 'ghost'} aria-label={name ? `${shown}: ${name}` : undefined} onClick={() => copy(src ? loadText(src) : text!)}>{shown}</Button>
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}

async function loadText(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`${src}: ${response.status}`)
  return new Blob([await response.text()], { type: 'text/plain' })
}
