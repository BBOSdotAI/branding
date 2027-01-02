'use client'

import { Dialog as Base } from '@base-ui/react/dialog'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { ButtonGroupContext } from '../button-group-context.ts'
import { classNames } from '../class-names.ts'
import { useGrowFrom } from '../grow-from.ts'
import { popupStyles } from '../popup-styles.ts'
import { color, elevation, layer, size, type } from '../theme/tokens.stylex.ts'

/** On a phone it is a sheet at the bottom. */
const PHONE = '@media (max-width: 560px)'
const ROUND = size['--os-radius-lg']
const SHEET = `${ROUND} ${ROUND} 0 0`
const LINE = `inset 0 1px color-mix(in srgb, ${color['--os-text']} 8%, transparent)`

const styles = stylex.create({
  // Above sticky bars of the page. The native <dialog> had the top layer for this.
  layer: { position: 'fixed', inset: 0, zIndex: layer['--os-z-overlay'] },
  popup: {
    boxSizing: 'border-box',
    display: 'block',
    width: { default: `min(480px, calc(100vw - ${size['--os-space-8']}))`, [PHONE]: '100%' },
    height: 'fit-content',
    maxHeight: `calc(100dvh - ${size['--os-space-8']})`,
    margin: { default: 'auto', [PHONE]: 'auto 0 0' },
    overflow: 'auto',
    padding: 0,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: { default: ROUND, [PHONE]: SHEET },
    '--modal-away': { default: null, [PHONE]: '0 100%' },
    '--modal-clip': { default: null, [PHONE]: `inset(0 round ${SHEET})` },
    '--modal-cover': { default: null, [PHONE]: 'transparent' },
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-overlay'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    lineHeight: 1.5,
    outline: 'none',
  },
  body: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-4'],
    padding: size['--os-space-6'],
  },
  last: { paddingBottom: { default: size['--os-space-6'], [PHONE]: `calc(${size['--os-space-6']} + env(safe-area-inset-bottom, 0px))` } },
  head: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '6px' },
  meta: { marginBottom: size['--os-space-1'], color: color['--os-muted'], fontFamily: type['--os-font-mono'], fontSize: type['--os-size-small'] },
  title: {
    margin: 0,
    fontFamily: type['--os-font-display'],
    fontSize: `calc(${type['--os-size-body']} + 1px)`,
    fontWeight: 600,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    textWrap: 'balance',
  },
  description: { margin: 0, color: color['--os-muted'] },
  // Stays in view while a long dialog scrolls.
  foot: {
    boxSizing: 'border-box',
    position: 'sticky',
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-4'],
    paddingBlock: '14px',
    paddingBottom: { default: '14px', [PHONE]: 'calc(14px + env(safe-area-inset-bottom, 0px))' },
    paddingInline: `${size['--os-space-6']} ${size['--os-space-4']}`,
    backgroundColor: `color-mix(in srgb, ${color['--os-text']} 3%, ${color['--os-surface']})`,
    boxShadow: LINE,
  },
  hints: { display: { default: 'flex', [PHONE]: 'none', '@media (pointer: coarse)': 'none' }, flexWrap: 'wrap', gap: `${size['--os-space-1']} 14px`, color: color['--os-muted'], fontSize: type['--os-size-small'] },
  key: {
    marginInlineEnd: '5px',
    paddingBlock: '1px',
    paddingInline: '6px',
    borderRadius: '5px',
    backgroundColor: color['--os-mark'],
    color: color['--os-text'],
    fontFamily: type['--os-font-mono'],
    fontSize: '11px',
  },
  actions: {
    display: { default: 'flex', [PHONE]: 'grid' },
    gridAutoFlow: 'column',
    gridAutoColumns: 'minmax(min-content, 1fr)',
    flexGrow: 1,
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: { default: 'end', [PHONE]: 'normal' },
    gap: size['--os-space-2'],
  },
})

export type DialogProps = {
  /** Names the dialog for screen readers, so it is required. */
  title: ReactNode
  description?: ReactNode
  /** A short line over the title: what it is about, such as an id. */
  meta?: ReactNode
  /** The button that opens the dialog and gets the focus back. */
  trigger?: ReactElement
  /** The row of buttons at the bottom, the main one last. Put one <DialogClose> in it. */
  actions?: ReactNode
  /** Keys that work in it, beside the buttons. Not shown on a phone. */
  hints?: { keys: string, label: string }[]
  children?: ReactNode
  className?: string
  /**
   * Where the dialog is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current.
   * A transform or z-index on this element or above it also traps the dialog there.
   */
  container?: Base.Portal.Props['container']
} & Pick<Base.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & Omit<ComponentProps<typeof Base.Popup>, 'title' | 'className' | 'children' | 'render'>

/** A press outside does not close it: that would lose what the person typed. */
export function Dialog({ title, description, meta, trigger, actions, hints, children, className, open, defaultOpen, onOpenChange, container, ...props }: DialogProps) {
  const grow = useGrowFrom()
  const foot = Boolean(actions || hints)
  return (
    <Base.Root disablePointerDismissal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger ref={grow.trigger} render={trigger} />}
      <Base.Portal container={container ?? undefined}>
        <Base.Backdrop {...stylex.props(styles.layer, popupStyles.backdrop)} />
        <Base.Popup {...props} render={<div ref={grow.popup} />} className={classNames(stylex.props(styles.layer, popupStyles.modal, styles.popup).className, className)}>
          <ButtonGroupContext value={null}>
            <div {...stylex.props(styles.body, !foot && styles.last)}>
              <div {...stylex.props(styles.head)}>
                {meta && <div {...stylex.props(styles.meta)}>{meta}</div>}
                <Base.Title {...stylex.props(styles.title)}>{title}</Base.Title>
                {description && <Base.Description {...stylex.props(styles.description)}>{description}</Base.Description>}
              </div>
              {children}
            </div>
            {foot && (
              <div {...stylex.props(styles.foot)}>
                {hints && <div {...stylex.props(styles.hints)}>{hints.map(({ keys, label }) => <span key={keys}><kbd {...stylex.props(styles.key)}>{keys}</kbd>{label}</span>)}</div>}
                {actions && <div {...stylex.props(styles.actions)}>{actions}</div>}
              </div>
            )}
          </ButtonGroupContext>
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  )
}

/** Closes the dialog around it: <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>. */
export const DialogClose = Base.Close
