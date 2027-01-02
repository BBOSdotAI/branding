import { Button, Tooltip } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Eye } from 'lucide-react'
import { useTranslations } from 'next-intl'
import type { MouseEvent } from 'react'
import { CopyCode } from '@/components/library/browse/copy-code'
import type { CardItem } from '@/lib/library-cards'

const styles = stylex.create({
  actions: { display: 'flex', gap: 'var(--os-space-1)' },
})

/** What can be pressed on its own in a card. The slider has a track beside its field. */
const CONTROLS = 'a, button, input, select, textarea, label, summary, [role=slider], [data-orientation]:has(input)'

/** A press on the card itself, and not on something in it or in a popup that belongs to it. */
export const onItself = (event: MouseEvent) => event.isTrusted && event.currentTarget.contains(event.target as Node) && !(event.target as Element).closest(CONTROLS)

/** New and experimental come before the topic: most items are neither. */
export function useNote() {
  const t = useTranslations('library')
  return ({ fresh, status, group }: CardItem) => (fresh ? t('status.new') : status === 'experimental' ? t('status.experimental') : t(`groups.${group}`))
}

export function ItemActions({ item, onLook }: { item: CardItem, onLook: (item: CardItem) => void }) {
  const look = useTranslations('library.card')('look')
  return (
    <div {...stylex.props(styles.actions)}>
      <CopyCode item={item} />
      <Tooltip text={look} trigger={<Button variant="ghost" size="sm" iconOnly aria-label={`${look}: ${item.name}`} aria-haspopup="dialog" onClick={() => onLook(item)}><Eye size={16} aria-hidden /></Button>} />
    </div>
  )
}
