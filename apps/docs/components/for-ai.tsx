import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { CopyButton } from '@/components/copy-button'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  box: {
    display: 'grid',
    justifyItems: 'start',
    gap: 'var(--os-space-2)',
    marginTop: 'var(--os-space-12)',
    padding: 'var(--os-space-4)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
  },
  title: { margin: 0, fontSize: 'var(--os-size-body)', fontWeight: 600 },
  buttons: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
})

/** The one file to give to an AI. It is in English on every page. */
export async function ForAi() {
  const t = await getTranslations('docs')
  return (
    <aside aria-labelledby="for-ai" {...stylex.props(styles.box)}>
      <h2 id="for-ai" {...stylex.props(styles.title)}>{t('forAi')}</h2>
      <p {...stylex.props(shared.muted)}>{t('forAiText')}</p>
      <div {...stylex.props(styles.buttons)}>
        <CopyButton src="/DESIGN.md" label={t('copyRules')} />
        {/* A file and not a page: a plain <a>, without the language in front. */}
        <ButtonLink href="/DESIGN.md">{t('openFile')}</ButtonLink>
        <ButtonLink href="/llms.txt">llms.txt</ButtonLink>
      </div>
    </aside>
  )
}
