import type { Translation } from '../doc-types.ts'
import type { doc as english } from './table.doc.ts'

export const doc = {
  description: '比较多列数据。过宽的表格在自身框内滚动。',
  props: {
    label: '为屏幕阅读器命名表格框，因此为必填。',
    columns: '按顺序排列的列。numeric 右对齐，wrap 允许长文本换行，mono 用于编号和代码。',
    rows: '每一行有自己的 id，单元格按列的 key 排放。',
    empty: '没有任何行时显示的自定义文字。',
  },
  guidelines: {
    do: { numbers: '把数字列标记为 numeric，使数字对齐。' },
    dont: { phone: '手机上需要打开的简短列表不要用表格：请使用 DenseList。' },
  },
  a11y: {
    keyboard: '表格框可以获得焦点，方向键可滚动它。',
    headers: '每一列都有表头，屏幕阅读器会连同单元格一起朗读。',
  },
  examples: {
    tasks: '任务',
  },
  previews: {
    tasks: '<Table label="任务" columns={[{ key: \'id\', header: \'ID\', mono: true }, { key: \'title\', header: \'标题\', wrap: true }, { key: \'status\', header: \'状态\' }, { key: \'hours\', header: \'工时\', numeric: true }]} rows={[{ id: \'31\', cells: { id: \'TASK-031\', title: \'MCP Sync Server\', status: <StatusBadge status="progress">进行中</StatusBadge>, hours: \'12.5\' } }]} />',
  },
} satisfies Translation<typeof english>
