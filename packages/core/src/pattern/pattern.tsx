import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { patternPaths } from '../pattern-paths.ts'
import { type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  pattern: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    width: '320px',
    maxWidth: '100%',
    aspectRatio: '1',
    margin: 0,
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  art: { boxSizing: 'border-box', display: 'block', width: '100%', height: '100%' },
})

export type PatternName = keyof typeof patternPaths

export type PatternProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** What the page says: structure, intelligence, computation, orchestration, distribution or collaboration. */
  name: PatternName
}

/** Static art in the colour of the text. It is not a logo, an icon or a status. */
export function Pattern({ name, className, ...props }: PatternProps) {
  return (
    <div aria-hidden="true" {...props} className={classNames(stylex.props(styles.pattern).className, className)}>
      <svg viewBox="0 0 64 64" fill="currentColor" {...stylex.props(styles.art)}>
        {patternPaths[name].map(([opacity, d]) => <path key={opacity} opacity={opacity} d={d} />)}
      </svg>
    </div>
  )
}
