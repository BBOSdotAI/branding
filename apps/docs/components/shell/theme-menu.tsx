import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { AccentChoice } from '@/components/shell/accent-choice'
import { LookActions } from '@/components/shell/look-actions'
import { StyleChoice } from '@/components/shell/style-choice'
import { ThemeChoice } from '@/components/shell/theme-choice'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  // Only the dot on a narrow screen. The word stays the name of the button.
  button: { paddingInline: { default: '12px', [media.desktop]: 'var(--os-space-4)' } },
  dot: { width: '14px', height: '14px', borderRadius: '50%', backgroundColor: 'var(--os-accent)' },
  // No display: the popover decides it.
  menu: { width: 'min(316px, calc(100vw - 32px))', padding: '12px', borderRadius: 'var(--os-radius-lg)' },
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  part: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
  title: { margin: 0, fontSize: 'var(--os-size-small)', fontWeight: 500 },
})

/** The whole look: light or dark, the style, the colours, and all of it to take along. A native popover, like the language menu. */
export function ThemeMenu() {
  const t = useTranslations('theme')
  return (
    <>
      <Button popoverTarget="theme-menu" {...stylex.props(styles.button)}>
        <span aria-hidden {...stylex.props(styles.dot)} />
        <span {...stylex.props(shared.wideWord)}>{t('label')}</span>
      </Button>
      <div id="theme-menu" popover="auto" {...stylex.props(shared.headerMenu, styles.menu)}>
        <div {...stylex.props(styles.content)}>
          <ThemeChoice />
          <div {...stylex.props(styles.part)}>
            <p aria-hidden {...stylex.props(styles.title)}>{t('style')}</p>
            <StyleChoice />
          </div>
          <div {...stylex.props(styles.part)}>
            <p aria-hidden {...stylex.props(styles.title)}>{t('accent')}</p>
            <AccentChoice />
          </div>
          <LookActions />
        </div>
      </div>
    </>
  )
}
