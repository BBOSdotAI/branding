'use client'

import { Toast } from '@base-ui/react/toast'
import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { Button } from '../button/button.tsx'
import { color, elevation, layer, motion, size, type } from '../theme/tokens.stylex.ts'

const manager = Toast.createToastManager()

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const RING = `2px solid ${color['--os-accent']}`

const styles = stylex.create({
  // Above the Dialog, so that it can be dismissed while one is open.
  viewport: {
    boxSizing: 'border-box',
    position: 'fixed',
    zIndex: layer['--os-z-toast'],
    insetInlineEnd: size['--os-space-4'],
    bottom: `calc(${size['--os-space-4']} + env(safe-area-inset-bottom))`,
    display: 'flex',
    flexDirection: 'column-reverse',
    gap: size['--os-space-2'],
    width: `min(360px, calc(100vw - ${size['--os-space-8']}))`,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    outline: { default: null, ':focus-visible': RING },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  toast: {
    boxSizing: 'border-box',
    display: { default: 'grid', '[data-limited]': 'none' },
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-4'],
    padding: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-overlay'],
    color: color['--os-text'],
    overflowWrap: 'anywhere',
    outline: { default: null, ':focus-visible': RING },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    opacity: { default: 1, '[data-starting-style]': 0, '[data-ending-style]': 0 },
    transform: {
      default: 'none',
      '[data-starting-style]': `translateY(${size['--os-space-6']}) scale(0.9)`,
      '[data-ending-style]': `translateY(${size['--os-space-4']}) scale(0.94)`,
    },
    transitionProperty: 'opacity, transform',
    transitionDuration: { default: motion['--os-duration-slow'], [REDUCED]: '0s', '[data-ending-style]': { default: motion['--os-duration-fast'], [REDUCED]: '0s' } },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  title: { margin: 0, fontSize: type['--os-size-body'], fontWeight: 500, lineHeight: 1.5 },
  description: { margin: 0, color: color['--os-muted'], fontSize: type['--os-size-ui'] },
})

/**
 * Says that something has just finished. Call it from client code, with <Toaster /> on the page.
 * Not for an error that needs action: a toast goes away by itself.
 */
export function toast({ title, description }: { title: ReactNode; description?: ReactNode }) {
  manager.add({ title, description })
}

export type ToasterProps = {
  /** The words of the button that closes a toast. */
  dismissLabel?: string
  /** Names the region of the toasts for screen readers. */
  label?: string
  /** Where the toasts are added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Toast.Portal.Props['container']
}

function Toasts({ dismissLabel }: { dismissLabel: string }) {
  return Toast.useToastManager().toasts.map((item) => (
    <Toast.Root key={item.id} toast={item} swipeDirection={[]} {...stylex.props(styles.toast)}>
      {/* A div: an h2 would put every toast into the outline of the page. */}
      <Toast.Title render={<div />} {...stylex.props(styles.title)} />
      <Toast.Description render={<div />} {...stylex.props(styles.description)} />
      {/* Base UI hides the button from screen readers until the toasts have the pointer or the focus. */}
      <Toast.Close aria-hidden={undefined} render={<Button variant="ghost" />}>{dismissLabel}</Toast.Close>
    </Toast.Root>
  ))
}

/** Put it on the page once, before the parts that call toast(): a toast added earlier is lost. */
export function Toaster({ dismissLabel = 'Dismiss', label = 'Notifications', container }: ToasterProps) {
  return (
    <Toast.Provider toastManager={manager}>
      <Toast.Portal container={container ?? undefined}>
        <Toast.Viewport aria-label={label} {...stylex.props(styles.viewport)}>
          <Toasts dismissLabel={dismissLabel} />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}
