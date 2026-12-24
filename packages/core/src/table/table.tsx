import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { tableStyles } from '../table-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  frame: {
    boxSizing: 'border-box',
    margin: 0,
    overflowX: 'auto',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: color['--os-border'],
    borderRadius: size['--os-radius'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-text']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
})

export type TableProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Names the frame, which scrolls when the table is wider than it. */
  label: string
  /** numeric aligns right, wrap lets long text break, mono is for ids and codes. */
  columns: { key: string, header: ReactNode, numeric?: boolean, wrap?: boolean, mono?: boolean }[]
  /** Each row has an id of its own, and its cells under the keys of the columns. */
  rows: { id: string, cells: Record<string, ReactNode> }[]
  /** What the table says when it has no rows. */
  empty?: ReactNode
}

export function Table({ label, columns, rows, empty = 'No data', className, ...props }: TableProps) {
  return (
    <div role="region" aria-label={label} tabIndex={0} {...props} className={classNames(stylex.props(styles.frame).className, className)}>
      <table {...stylex.props(tableStyles.table)}>
        <thead {...stylex.props(tableStyles.part)}>
          <tr {...stylex.props(tableStyles.part)}>
            {columns.map((column) => (
              <th key={column.key} scope="col" {...stylex.props(tableStyles.cell, tableStyles.head, column.numeric && tableStyles.numeric)}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody {...stylex.props(tableStyles.part)}>
          {rows.map((row, index) => (
            <tr key={row.id} {...stylex.props(tableStyles.row)}>
              {columns.map((column) => (
                <td key={column.key} {...stylex.props(tableStyles.cell, column.mono && tableStyles.mono, column.wrap && tableStyles.wrap, column.numeric && tableStyles.numeric, index === rows.length - 1 && tableStyles.last)}>
                  {row.cells[column.key]}
                </td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr {...stylex.props(tableStyles.part)}>
              <td colSpan={columns.length} {...stylex.props(tableStyles.cell, tableStyles.head, tableStyles.last)}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
