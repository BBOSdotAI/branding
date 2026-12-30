'use client'

import { Menu as Base } from '@base-ui/react/menu'
import * as stylex from '@stylexjs/stylex'
import { useId, type ComponentProps, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { popupStyles, type Side } from '../popup-styles.ts'
import { renderLink } from '../render-link.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const HIGH_CONTRAST = '@media (forced-colors: active)'

const styles = stylex.create({
  popup: { minWidth: 'max(180px, var(--anchor-width))', padding: size['--os-space-1'], overflow: 'auto' },
  group: {
    boxSizing: 'border-box',
    borderTopWidth: { default: size['--os-stroke'], ':first-child': 0 },
    borderTopStyle: 'solid',
    borderTopColor: color['--os-border'],
    marginTop: { default: size['--os-space-1'], ':first-child': 0 },
    paddingTop: { default: size['--os-space-1'], ':first-child': 0 },
  },
  heading: {
    boxSizing: 'border-box',
    paddingBlock: size['--os-space-1'],
    paddingInline: size['--os-space-2'],
    color: color['--os-muted'],
    fontFamily: type['--os-font-mono'],
    fontSize: type['--os-size-small'],
    textTransform: 'uppercase',
  },
  item: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-2'],
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    paddingInline: size['--os-space-2'],
    borderRadius: size['--os-radius-sm'],
    color: { default: color['--os-text'], '[data-disabled]': color['--os-border-strong'] },
    textDecoration: 'none',
    cursor: { default: 'pointer', '[data-disabled]': 'not-allowed' },
    backgroundColor: { default: null, '[data-highlighted]': color['--os-surface-raised'] },
    // Forced colours drop the background, which would hide the row that Enter runs.
    outline: { default: 'none', '[data-highlighted]': { default: 'none', [HIGH_CONTRAST]: '2px solid Highlight' } },
    outlineOffset: { default: null, '[data-highlighted]': { default: null, [HIGH_CONTRAST]: '-2px' } },
  },
  danger: { color: { default: color['--os-danger'], '[data-disabled]': color['--os-border-strong'] } },
})

/** One row. With href it is a link; render takes the link of a router. icon: an svg with its own size, 16px as a rule. */
export type MenuAction = { id: string; label: string; icon?: ReactNode; danger?: boolean; disabled?: boolean; href?: string; render?: ReactElement }

export type MenuProps = Omit<ComponentProps<typeof Base.Popup>, 'className' | 'children' | 'render' | 'id' | 'onSelect' | 'finalFocus'> & {
  /** The button that opens the menu, names it and gets the focus back. */
  trigger: ReactElement
  /** The actions, with a line between the groups. Each id is used once. */
  groups: { label?: string; items: MenuAction[] }[]
  /** Runs an action, by its id. A link does not call it. */
  onSelect?: (id: string) => void
  side?: Side
  /** Which edge of the trigger it lines up with. */
  align?: 'start' | 'center' | 'end'
  className?: string
  /** Where the menu is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
} & Pick<Base.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'>

// A held Enter that opened the menu would run its first action.
function dropRepeats(event: KeyboardEvent) {
  if (!event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return
  event.preventDefault()
  event.stopPropagation()
}

function Row({ action, onSelect }: { action: MenuAction; onSelect: MenuProps['onSelect'] }) {
  const { className } = stylex.props(styles.item, action.danger && styles.danger)
  const content = <>{action.icon}{action.label}</>
  if (action.href === undefined || action.disabled) {
    return <Base.Item label={action.label} disabled={action.disabled} onClick={() => onSelect?.(action.id)} className={className}>{content}</Base.Item>
  }
  const link = action.render && renderLink(action.render, undefined, undefined, null, { href: action.href })
  return <Base.LinkItem closeOnClick label={action.label} href={action.href} render={link} className={className}>{content}</Base.LinkItem>
}

export function Menu({ trigger, groups, onSelect, side = 'bottom', align = 'start', className, container, open, defaultOpen, onOpenChange, ...props }: MenuProps) {
  const id = useId()
  return (
    <Base.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Base.Trigger render={trigger} />
      <Base.Portal container={container ?? undefined}>
        <Base.Positioner side={side} align={align} sideOffset={6} collisionPadding={8} {...stylex.props(popupStyles.positioner)}>
          <Base.Popup {...props} onKeyDownCapture={dropRepeats} className={classNames(stylex.props(popupStyles.popup, styles.popup).className, className)}>
            {groups.map((group, index) => (
              <Base.Group key={`${id} ${index}`} {...stylex.props(styles.group)}>
                {group.label && <Base.GroupLabel {...stylex.props(styles.heading)}>{group.label}</Base.GroupLabel>}
                {group.items.map((action) => <Row key={action.id} action={action} onSelect={onSelect} />)}
              </Base.Group>
            ))}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
