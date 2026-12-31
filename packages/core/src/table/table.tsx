import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { classNames } from '../class-names.ts'
import { tableStyles } from '../table-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'
import { PinnedFrame } from './pinned-frame.tsx'

const styles = stylex.create({
  frame: {
    boxSizing: 'border-box',
    margin: 0,
    overflowX: 'auto',
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours draw it
    borderRadius: size['--os-radius'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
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
  /** The first column stays while the others scroll sideways. */
  pinFirst?: boolean
}

export function Table({ label, columns, rows, empty = 'No data', pinFirst, className, ...props }: TableProps) {
  const Frame = pinFirst ? PinnedFrame : 'div'
  // Bounded, so that a long first cell cannot cover the whole frame of a phone.
  const content = (node: ReactNode, pinned: boolean) => pinned ? <div {...stylex.props(tableStyles.pinContent)}>{node}</div> : node
  return (
    <Frame role="region" aria-label={label} tabIndex={0} {...props} className={classNames(stylex.props(styles.frame).className, className)}>
      <table {...stylex.props(tableStyles.table)}>
        <thead {...stylex.props(tableStyles.part)}>
          <tr {...stylex.props(tableStyles.part)}>
            {columns.map((column, at) => {
              const pinned = pinFirst === true && at === 0
              return (
                <th key={column.key} scope="col" data-pinned={pinned || undefined} {...stylex.props(tableStyles.cell, tableStyles.head, column.numeric && tableStyles.numeric, pinned && tableStyles.pinned, pinned && tableStyles.pinnedHead)}>
                  {content(column.header, pinned)}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody {...stylex.props(tableStyles.part)}>
          {rows.map((row, index) => (
            <tr key={row.id} {...stylex.props(tableStyles.row, pinFirst && tableStyles.pinnedRow)}>
              {columns.map((column, at) => {
                const pinned = pinFirst === true && at === 0
                return (
                  <td key={column.key} data-pinned={pinned || undefined} {...stylex.props(tableStyles.cell, column.mono && tableStyles.mono, column.wrap && !pinned && tableStyles.wrap, column.numeric && tableStyles.numeric, index === rows.length - 1 && tableStyles.last, pinned && tableStyles.pinned, pinned && tableStyles.pinnedCell)}>
                    {content(row.cells[column.key], pinned)}
                  </td>
                )
              })}
            </tr>
          ))}
          {!rows.length && (
            <tr {...stylex.props(tableStyles.part)}>
              <td colSpan={columns.length} {...stylex.props(tableStyles.cell, tableStyles.head, tableStyles.last)}><div {...stylex.props(tableStyles.empty)}>{empty}</div></td>
            </tr>
          )}
        </tbody>
      </table>
    </Frame>
  )
}
