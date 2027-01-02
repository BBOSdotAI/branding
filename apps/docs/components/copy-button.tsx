'use client'

import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, Copy } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { useCopy } from '@/lib/use-copy'

type CopyButtonProps = {
  /** What is copied, for screen readers, when several buttons on a page have the same label. */
  name?: string
  label?: string
  /** quiet: a small button with an icon, for the line under a title. icon: the icon alone. */
  look?: 'quiet' | 'icon'
} & ({ text: string, src?: undefined } | { src: string, text?: undefined })

/** src is the address of a file: it is loaded on click, so its text does not weigh on the page. */
export function CopyButton({ text, src, name, label, look }: CopyButtonProps) {
  const t = useTranslations('copy')
  const { result, copy } = useCopy()
  const shown = result || label || t('copy')
  const press = () => copy(src ? loadText(src) : text!)
  const Icon = result ? Check : Copy
  return (
    <>
      {look === 'icon'
        ? <Button variant="ghost" size="sm" iconOnly aria-label={name ? `${shown}: ${name}` : shown} onClick={press}><Icon size={14} aria-hidden /></Button>
        : (
          <Button variant={look ? 'outline' : src ? 'secondary' : 'ghost'} size={look ? 'sm' : undefined} aria-label={name ? `${shown}: ${name}` : undefined} onClick={press}>
            {look && <Icon size={14} aria-hidden />}
            {shown}
          </Button>
        )}
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}

async function loadText(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`${src}: ${response.status}`)
  return new Blob([await response.text()], { type: 'text/plain' })
}
