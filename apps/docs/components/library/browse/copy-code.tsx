import { Button, Tooltip } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, Copy } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import type { CardItem } from '@/lib/library-cards'
import { useCopy } from '@/lib/use-copy'

/** Copies the line that brings the item into a project. */
export function CopyCode({ item }: { item: CardItem }) {
  const t = useTranslations('library.card')
  const { result, copy } = useCopy()
  const name = t('src' in item.preview ? 'copyCommand' : 'copyImport')
  const Icon = result ? Check : Copy
  return (
    <>
      <Tooltip text={result || name} trigger={<Button variant="ghost" size="sm" iconOnly aria-label={`${name}: ${item.name}`} onClick={() => copy(item.code)}><Icon size={14} aria-hidden /></Button>} />
      <span role="status" {...stylex.props(shared.hidden)}>{result}</span>
    </>
  )
}
