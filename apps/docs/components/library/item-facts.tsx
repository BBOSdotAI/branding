import { Badge, ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowUpRight, Hash, Package } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { CopyPage } from '@/components/docs/copy-page'
import { type Item, itemPath } from '@/lib/resources'
import { REPOSITORY } from '@/lib/site'

const styles = stylex.create({
  facts: { display: 'flex', flexWrap: 'wrap', width: '100%', alignItems: 'center', columnGap: 'var(--os-space-4)', rowGap: 'var(--os-space-2)', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)' },
  fact: { display: 'inline-flex', alignItems: 'center', gap: '6px' },
  actions: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-1)', marginInlineStart: { default: 0, '@media (min-width: 640px)': 'auto' } },
})

const sourceOf = ({ slug, doc, entry }: Item) => `${REPOSITORY}/tree/main/packages/${entry ? 'core/src' : `cli/resources/${doc.kind}s`}/${slug}`

/** The line under the description of an item. */
export function ItemFacts({ item, englishOnly }: { item: Item, englishOnly: boolean }) {
  const t = useTranslations('library')
  const { status, group } = item.doc
  return (
    <div {...stylex.props(styles.facts)}>
      <Badge tone={status === 'stable' ? 'success' : 'neutral'} look={status === 'stable' ? 'soft' : 'outline'}>{t(`status.${status}`)}</Badge>
      <span {...stylex.props(styles.fact)}><Hash size={14} aria-hidden />{t(`groups.${group}`)}</span>
      <span {...stylex.props(styles.fact)}><Package size={14} aria-hidden />{item.entry ? '@88os/core' : '@88os/cli'}</span>
      {englishOnly && <span>{t('page.englishOnly')}</span>}
      <div {...stylex.props(styles.actions)}>
        <CopyPage path={itemPath(item)} />
        <ButtonLink href={sourceOf(item)} variant="ghost" size="sm" aria-label={t('page.source')}>GitHub<ArrowUpRight size={14} aria-hidden /></ButtonLink>
      </div>
    </div>
  )
}
