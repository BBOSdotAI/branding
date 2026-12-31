import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { AccentChoice } from '@/components/shell/accent-choice'
import { ThemeChoice } from '@/components/shell/theme-choice'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  // Only the dot on a narrow screen. The word stays the name of the button.
  button: { paddingInline: { default: '12px', [media.desktop]: 'var(--os-space-4)' } },
  dot: { width: '14px', height: '14px', borderRadius: '50%', backgroundColor: 'var(--os-accent)' },
  // No display: the popover decides it.
  menu: { width: '264px', padding: '12px', borderRadius: 'var(--os-radius-lg)' },
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
})

/** Light or dark, the accent, and both to take along. A native popover, like the language menu. */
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
          <AccentChoice />
        </div>
      </div>
    </>
  )
}
