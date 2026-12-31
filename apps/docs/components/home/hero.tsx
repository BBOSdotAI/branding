import { ButtonLink } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useLocale, useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { ITEMS, LIBRARY } from '@/lib/resources'
import { GET_STARTED } from '@/lib/site'
import { HeroStage } from './hero-stage.tsx'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const wordIn = stylex.keyframes({ from: { opacity: 0, transform: 'translateY(45%)', filter: 'blur(10px)' } })
const rise = stylex.keyframes({ from: { opacity: 0, transform: 'translateY(16px)' } })

const styles = stylex.create({
  text: { display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(40px, 7svh, 72px)', textAlign: 'center' },
  title: { fontSize: 'var(--os-size-display)', lineHeight: 1.08 },
  // Chinese has no words to split, and its characters need more room.
  close: { letterSpacing: { default: null, ':lang(zh)': '-0.01em' } },
  word: {
    display: 'inline-block',
    animationName: { default: wordIn, [REDUCED]: 'none' },
    animationDuration: '900ms',
    animationTimingFunction: 'var(--os-ease-out)',
    animationFillMode: 'backwards',
  },
  after: {
    animationName: { default: rise, [REDUCED]: 'none' },
    animationDuration: '800ms',
    animationTimingFunction: 'var(--os-ease-out)',
    animationFillMode: 'backwards',
  },
  delay: (ms: number) => ({ animationDelay: `${ms}ms` }),
  sub: { maxWidth: '640px', marginTop: 'var(--os-space-4)', color: 'var(--os-muted)', textWrap: 'balance' },
  actions: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'var(--os-space-2)', marginTop: 'var(--os-space-6)' },
  action: { minHeight: '48px', paddingInline: 'var(--os-space-6)', fontSize: 'var(--os-size-body)' },
})

export function Hero() {
  const t = useTranslations()
  const title = t('home.title')
  const chinese = useLocale() === 'zh'
  // "88OS" stays in one piece.
  const words = chinese ? title.match(/[\dA-Za-z]+|\S/g)! : title.split(' ')
  return (
    <section>
      <div {...stylex.props(shared.container, styles.text)}>
        {/* The name is the whole sentence: some screen readers would stop after each of the moving words. */}
        <h1 aria-label={title} {...stylex.props(styles.title, styles.close)}>
          {words.map((word, i) => [
            <span key={i} aria-hidden {...stylex.props(styles.word, styles.delay(i * 60))}>{word}</span>,
            chinese ? '' : ' ',
          ])}
        </h1>
        <p {...stylex.props(styles.after, styles.delay(120), styles.sub)}>{t('home.text', { items: ITEMS.length })}</p>
        <div {...stylex.props(styles.after, styles.delay(220), styles.actions)}>
          <ButtonLink variant="primary" render={<Link href={LIBRARY} />} {...stylex.props(styles.action)}>{t('home.browse')}</ButtonLink>
          <ButtonLink render={<Link href={GET_STARTED} />} {...stylex.props(styles.action)}>{t('site.getStarted')}</ButtonLink>
        </div>
      </div>
      <HeroStage />
    </section>
  )
}
