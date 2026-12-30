'use client'

import { Avatar as Base } from '@base-ui/react/avatar'
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  root: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    justifyContent: 'center',
    flex: 'none',
    margin: 0,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: color['--os-border-strong'],
    backgroundColor: color['--os-surface-raised'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 600,
    lineHeight: 1,
    overflow: 'hidden',
    verticalAlign: 'middle',
  },
  image: { boxSizing: 'border-box', display: 'block', width: '100%', height: '100%', objectFit: 'cover' },
})

const kinds = stylex.create({
  person: { borderRadius: '50%' },
  agent: { borderRadius: size['--os-radius-sm'] },
})

const sizes = stylex.create({
  small: { width: '24px', height: '24px', fontSize: type['--os-size-small'] },
  medium: { width: '32px', height: '32px', fontSize: type['--os-size-small'] },
  large: { width: '48px', height: '48px', fontSize: type['--os-size-body'] },
})

/** The first letter of the first and the last word. A name without spaces, as in Chinese, gives one. */
export function initialsOf(name: string) {
  const letters = name.normalize('NFC').split(/\s+/).flatMap((word) => word.match(/[\p{L}\p{N}]/u) ?? [])
  return [letters[0], letters.length > 1 ? letters.at(-1) : ''].join('').toUpperCase()
}

export type AvatarProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Read by screen readers. Pass aria-hidden when the name stands next to it. */
  name: string
  /** The picture. The initials show until it has loaded, and when it cannot load. */
  src?: string
  /** A person is round, an agent is square, so that nobody takes one for the other. */
  kind?: 'person' | 'agent'
  size?: 'small' | 'medium' | 'large'
}

export function Avatar({ name, src, kind = 'person', size: scale = 'medium', className, ...props }: AvatarProps) {
  return (
    <Base.Root role="img" aria-label={name} {...props} className={classNames(stylex.props(styles.root, kinds[kind], sizes[scale]).className, className)}>
      {src && <Base.Image src={src} alt="" {...stylex.props(styles.image)} />}
      {/* Two letters do not fit the small one. */}
      <Base.Fallback aria-hidden>{scale === 'small' ? [...initialsOf(name)][0] : initialsOf(name)}</Base.Fallback>
    </Base.Root>
  )
}
