'use client'

import { Menu as Base } from '@base-ui/react/menu'
import * as stylex from '@stylexjs/stylex'
import { useId, type ComponentProps, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { popupStyles, type Side } from '../popup-styles.ts'
import { renderLink } from '../render-link.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'
import { useGlide } from '../use-glide.ts'

const HIGH_CONTRAST = '@media (forced-colors: active)'

// Not farther than the padding of the popup, or it would scroll for a moment.
const rise = stylex.keyframes({ from: { opacity: 0, transform: `translateY(${size['--os-space-1']})`, filter: 'blur(2px)' } })

const styles = stylex.create({
  popup: {
    minWidth: 'max(180px, var(--anchor-width))',
    padding: size['--os-space-1'],
    overflow: 'auto',
    '::before': {
      insetInline: size['--os-space-1'],
      backgroundColor: { default: color['--os-surface-raised'], ':has([data-danger][data-highlighted])': `color-mix(in srgb, ${color['--os-danger']} 12%, ${color['--os-surface']})` },
    },
  },
  // The rows come one after another.
  rise: {
    animationName: { default: rise, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: motion['--os-duration-slow'],
    animationTimingFunction: motion['--os-ease-out'],
    animationFillMode: 'backwards',
  },
  delay: (ms: number) => ({ animationDelay: `${ms}ms` }),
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
    // Forced colours drop the background of the highlight, which would hide the row that Enter runs.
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

function Row({ action, index, onSelect }: { action: MenuAction; index: number; onSelect: MenuProps['onSelect'] }) {
  const look = { ...stylex.props(styles.item, action.danger && styles.danger, styles.rise, styles.delay(Math.min(index, 8) * 28)), 'data-danger': action.danger || undefined }
  const content = <>{action.icon}{action.label}</>
  if (action.href === undefined || action.disabled) {
    return <Base.Item label={action.label} disabled={action.disabled} onClick={() => onSelect?.(action.id)} {...look}>{content}</Base.Item>
  }
  const link = action.render && renderLink(action.render, undefined, undefined, null, { href: action.href })
  return <Base.LinkItem closeOnClick label={action.label} href={action.href} render={link} {...look}>{content}</Base.LinkItem>
}

export function Menu({ trigger, groups, onSelect, side = 'bottom', align = 'start', className, container, open, defaultOpen, onOpenChange, ...props }: MenuProps) {
  const id = useId()
  const glide = useGlide()
  const order = groups.flatMap(({ items }) => items)
  return (
    <Base.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Base.Trigger render={trigger} />
      <Base.Portal container={container ?? undefined}>
        <Base.Positioner ref={glide} side={side} align={align} sideOffset={6} collisionPadding={8} {...stylex.props(popupStyles.positioner)}>
          <Base.Popup {...props} onKeyDownCapture={dropRepeats} className={classNames(stylex.props(popupStyles.popup, popupStyles.glide, styles.popup).className, className)}>
            {groups.map((group, index) => (
              <Base.Group key={`${id} ${index}`} {...stylex.props(styles.group)}>
                {group.label && <Base.GroupLabel {...stylex.props(styles.heading)}>{group.label}</Base.GroupLabel>}
                {group.items.map((action) => <Row key={action.id} action={action} index={order.indexOf(action)} onSelect={onSelect} />)}
              </Base.Group>
            ))}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
