import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { Pattern, type PatternName } from '../pattern/pattern.tsx'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  title: {
    boxSizing: 'border-box',
    display: { default: 'flex', '[hidden]': 'none' },
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: size['--os-space-8'],
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  words: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-4'] },
  heading: { boxSizing: 'border-box', margin: 0, fontWeight: 500 },
  h2: { fontFamily: type['--os-font-display'], fontSize: type['--os-size-h2'], letterSpacing: type['--os-tracking-h1'], lineHeight: 1.2, textWrap: 'balance' },
  h3: { fontFamily: type['--os-font-sans'], fontSize: type['--os-size-body'] },
})

export type SectionTitleProps = Omit<ComponentProps<'div'>, 'title' | 'children'> & {
  title: Exclude<ReactNode, null | undefined | boolean>
  /** Above the title: "Part 2". */
  eyebrow?: ReactNode
  /** Beside the words, never behind them. One on a screen. */
  pattern?: PatternName
  /** The level of the heading, which also sets its size. */
  titleAs?: 'h2' | 'h3'
}

/** Opens a part of a slide deck or an article. */
export function SectionTitle({ title, eyebrow, pattern, titleAs: Heading = 'h2', className, ...props }: SectionTitleProps) {
  return (
    <div {...props} className={classNames(stylex.props(styles.title).className, className)}>
      <div {...stylex.props(styles.words)}>
        {hasContent(eyebrow) && <p {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{eyebrow}</p>}
        <Heading {...stylex.props(styles.heading, styles[Heading])}>{title}</Heading>
      </div>
      {pattern && <Pattern name={pattern} style={{ width: 240 }} />}
    </div>
  )
}
