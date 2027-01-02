import { Dialog } from '@base-ui/react/dialog'
import { Badge, Button, ButtonLink, Tooltip } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { CodeBlock } from '@/components/code-block'
import { quickStyles as styles } from '@/components/library/browse/quick-styles'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import type { CardItem } from '@/lib/library-cards'

type QuickSideProps = {
  item: CardItem
  description: string
  /** Of a component. null: it did not load. */
  use?: string | null
  /** Its place in the list, from 1. */
  now: number
  all: number
  /** 1 or -1: where the item came from. 0: it was opened. */
  way: number
  onGo: (way: 1 | -1) => void
}

export function QuickSide({ item, description, use, now, all, way, onGo }: QuickSideProps) {
  const t = useTranslations('library')
  const { name, lang, status, fresh } = item
  const stable = status === 'stable'
  const step = (Icon: LucideIcon, text: string, way: 1 | -1) => (
    <Tooltip text={text} trigger={<Button iconOnly aria-label={text} onClick={() => onGo(way)}><Icon size={16} aria-hidden /></Button>} />
  )
  return (
    <div {...stylex.props(styles.side)}>
      <div {...stylex.props(styles.top)}>
        {fresh ? <Badge look="solid">{t('status.new')}</Badge> : <Badge tone={stable ? 'success' : 'neutral'} look={stable ? 'soft' : 'outline'}>{t(`status.${status}`)}</Badge>}
        <span aria-hidden>{now} / {all}</span>
        {/* The focus stays on the button, so the next item is read out. */}
        <span role="status" {...stylex.props(shared.hidden)}>{way !== 0 && `${name}, ${t('quick.place', { now, all })}`}</span>
      </div>
      <div key={item.id} {...stylex.props(styles.text, way !== 0 && styles.come, styles.from(way))}>
        <div>
          <Dialog.Title lang={lang} {...stylex.props(styles.name)}>{name}</Dialog.Title>
          <Dialog.Description lang={lang} {...stylex.props(styles.description)}>{description}</Dialog.Description>
        </div>
        <div {...stylex.props(styles.part)}>
          <h3 {...stylex.props(styles.label)}>{t('quick.get')}</h3>
          <CodeBlock text={item.code} name={t('quick.get')} />
        </div>
        {use !== undefined && (
          <div {...stylex.props(styles.part)}>
            <h3 {...stylex.props(styles.label)}>{t('quick.use')}</h3>
            {use === null ? <p {...stylex.props(styles.description)}>{t('quick.failed')}</p> : <CodeBlock text={use} name={t('quick.use')} />}
          </div>
        )}
      </div>
      <div {...stylex.props(styles.end)}>
        <ButtonLink variant="primary" render={<Link href={item.href} />} {...stylex.props(styles.full)}>{t('quick.full')}<ArrowRight size={16} aria-hidden /></ButtonLink>
        {all > 1 && step(ChevronLeft, t('quick.previous'), -1)}
        {all > 1 && step(ChevronRight, t('quick.next'), 1)}
      </div>
    </div>
  )
}
