import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { SunMoon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import { ThemeChoice } from '@/components/shell/theme-choice'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  // On a narrow screen the choice is in the mobile menu.
  wideOnly: { display: { default: 'none', [media.tablet]: 'inline-flex' } },
})

/** A native popover, like the language menu. */
export function ThemeMenu() {
  const t = useTranslations('theme')
  return (
    <>
      <Button variant="ghost" iconOnly aria-label={t('label')} popoverTarget="theme-menu" {...stylex.props(styles.wideOnly)}>
        <SunMoon size={20} aria-hidden />
      </Button>
      <div id="theme-menu" popover="auto" {...stylex.props(shared.headerMenu)}><ThemeChoice /></div>
    </>
  )
}
