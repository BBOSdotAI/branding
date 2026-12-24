import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { logoPaths } from '../logo-paths.ts'
import { type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  // No colour of its own: it takes the one around it, white on dark or black on light.
  logo: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    flex: 'none',
    alignItems: 'center',
    gap: '0.62em',
    margin: 0,
    fontFamily: type['--os-font-sans'],
    fontSize: '20px',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 600,
    lineHeight: 1,
  },
  mark: { boxSizing: 'border-box', display: 'block', flex: 'none', width: '1.42em', height: '1.42em' },
  // Read, not seen.
  unseen: { boxSizing: 'border-box', position: 'absolute', width: '1px', height: '1px', margin: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
})

export type LogoProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** For a narrow place or a square. The word is still read. */
  markOnly?: boolean
}

/** The dot mark and the word belong together. font-size sets the size, color the colour of both. */
export function Logo({ markOnly, className, ...props }: LogoProps) {
  return (
    <span {...props} className={classNames(stylex.props(styles.logo).className, className)}>
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" {...stylex.props(styles.mark)}>
        {logoPaths.map(([opacity, d]) => <path key={opacity} opacity={opacity} d={d} />)}
      </svg>
      {markOnly ? <span {...stylex.props(styles.unseen)}>88OS</span> : '88OS'}
    </span>
  )
}
