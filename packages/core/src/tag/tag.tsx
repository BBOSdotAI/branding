import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { badgeStyles } from '../badge-styles.ts'
import { classNames } from '../class-names.ts'
import { color } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  tag: { borderColor: 'transparent', backgroundColor: color['--os-surface-raised'] },
  // Neither a status nor a priority, so inverted instead of coloured.
  overdue: { borderColor: color['--os-text'], backgroundColor: color['--os-text'], color: color['--os-bg'] },
})

export type TagProps = ComponentProps<'span'> & {
  /** Past its due date: "Overdue 2 days". */
  overdue?: boolean
}

export function Tag({ overdue = false, className, ...props }: TagProps) {
  return <span {...props} className={classNames(stylex.props(badgeStyles.pill, overdue ? styles.overdue : styles.tag).className, className)} />
}
