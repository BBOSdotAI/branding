import { ButtonLink, ParticleCanvas } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { GET_STARTED, SITE_NAME } from '@/lib/site'

// Beside the text on a wide screen, under it on a narrow one.
const beside = '@container (min-width: 720px)'

const styles = stylex.create({
  hero: {
    containerType: 'inline-size',
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'center',
    paddingBlock: 'var(--os-space-16)',
    minHeight: { default: '480px', '@media (min-width: 1024px)': 'min(100svh - 57px, 760px)' },
  },
  text: { display: 'grid', justifyItems: 'start', gap: 'var(--os-space-4)', maxWidth: { default: null, [beside]: '44%' } },
  actions: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
  canvas: {
    position: { default: 'static', [beside]: 'absolute' },
    top: 0,
    right: 0,
    width: { default: '100%', [beside]: '52%' },
    height: { default: '200px', [beside]: '100%' },
  },
})

export function Hero() {
  const t = useTranslations()
  return (
    <section {...stylex.props(styles.hero)}>
      <div {...stylex.props(styles.text)}>
        <p {...stylex.props(shared.eyebrow)}>{SITE_NAME}</p>
        <h1>Intelligence in Motion</h1>
        <p {...stylex.props(shared.muted)}>{t('home.text')}</p>
        <div {...stylex.props(styles.actions)}>
          <ButtonLink variant="primary" render={<Link href={GET_STARTED} />}>{t('site.getStarted')}</ButtonLink>
          <ButtonLink render={<Link href="/components" />}>{t('home.browse')}</ButtonLink>
        </div>
      </div>
      <ParticleCanvas mode="wave" {...stylex.props(styles.canvas)} />
    </section>
  )
}
