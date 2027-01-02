import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { KindLink, type ToKind } from '@/components/library/browse/kind-links'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  box: { display: 'grid', justifyItems: 'center', gap: 'var(--os-space-2)', paddingBlock: '96px', textAlign: 'center' },
  ways: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 'var(--os-space-4)', paddingTop: 'var(--os-space-4)' },
})

/** elsewhere: how many items of the other kinds match. */
export function NoResults({ elsewhere, to, onClear }: { elsewhere: number, to: ToKind, onClear: () => void }) {
  const t = useTranslations('library.browse')
  return (
    <div {...stylex.props(styles.box)}>
      <h2>{t('nothing')}</h2>
      <p {...stylex.props(shared.muted)}>{t('nothingHint')}</p>
      <div {...stylex.props(styles.ways)}>
        <Button onClick={onClear}>{t('clear')}</Button>
        {elsewhere > 0 && <KindLink to={to}>{t('elsewhere', { count: elsewhere })}</KindLink>}
      </div>
    </div>
  )
}
