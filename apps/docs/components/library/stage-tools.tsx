import { Button, ButtonLink, Tooltip } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowUpRight, type LucideIcon, Monitor, Moon, RotateCcw, Smartphone, Sun, Tablet } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { media } from '../../lib/breakpoints.stylex.ts'

export type Theme = 'dark' | 'light'
export type Width = '360' | '768' | 'full'

const styles = stylex.create({
  // On the line of the tabs.
  tools: { position: 'absolute', top: 0, insetInlineEnd: 0, display: 'flex', alignItems: 'center', gap: 'var(--os-space-1)' },
  group: { display: 'flex', gap: '2px' },
  // A phone is as narrow as the narrowest choice.
  widths: { display: { default: 'none', [media.tablet]: 'flex' } },
  tool: {
    borderColor: { default: 'transparent', '@media (forced-colors: active)': { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    backgroundColor: { default: 'transparent', ':hover': 'var(--os-surface-raised)', '[aria-pressed="true"]': 'var(--os-surface-raised)' },
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-pressed="true"]': 'var(--os-text)' },
  },
  link: { width: { default: '28px', '@media (pointer: coarse)': 'var(--os-touch)' }, paddingInline: 0 },
  divider: { width: 'var(--os-stroke)', height: '16px', marginInline: 'var(--os-space-1)', backgroundColor: 'var(--os-border)' },
})

function Tool({ Icon, name, pressed, onClick }: { Icon: LucideIcon, name: string, pressed?: boolean, onClick: () => void }) {
  return <Tooltip text={name} trigger={<Button variant="ghost" size="sm" iconOnly aria-label={name} aria-pressed={pressed} onClick={onClick} {...stylex.props(styles.tool)}><Icon size={16} aria-hidden /></Button>} />
}

type StageToolsProps = {
  theme: Theme
  onTheme: (theme: Theme) => void
  /** Without it the item has one size. */
  width?: Width
  onWidth: (width: Width) => void
  onReset: () => void
  /** The address of the preview alone. */
  src?: string
}

export function StageTools({ theme, onTheme, width, onWidth, onReset, src }: StageToolsProps) {
  const t = useTranslations('library.page')
  const divider = <span aria-hidden {...stylex.props(styles.divider)} />
  return (
    <div {...stylex.props(styles.tools)}>
      {width && (
        <div role="group" aria-label={t('width')} {...stylex.props(styles.group, styles.widths)}>
          {([['full', Monitor, t('full')], ['768', Tablet, '768px'], ['360', Smartphone, '360px']] as const)
            .map(([value, Icon, name]) => <Tool key={value} Icon={Icon} name={name} pressed={width === value} onClick={() => onWidth(value)} />)}
        </div>
      )}
      {width && <span {...stylex.props(styles.widths)}>{divider}</span>}
      <div role="group" aria-label={t('theme')} {...stylex.props(styles.group)}>
        {([['dark', Moon], ['light', Sun]] as const)
          .map(([value, Icon]) => <Tool key={value} Icon={Icon} name={t(value)} pressed={theme === value} onClick={() => onTheme(value)} />)}
      </div>
      {divider}
      <Tool Icon={RotateCcw} name={t('reset')} onClick={onReset} />
      {src && <ButtonLink href={src} target="_blank" variant="ghost" size="sm" aria-label={t('open')} {...stylex.props(styles.tool, styles.link)}><ArrowUpRight size={16} aria-hidden /></ButtonLink>}
    </div>
  )
}
