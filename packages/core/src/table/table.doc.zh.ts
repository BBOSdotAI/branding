import type { Translation } from '../doc-types.ts'
import type { doc as english } from './table.doc.ts'

export const doc = {
  description: '比较多列数据。过宽的表格在自身框内滚动。',
  props: {
    label: '为屏幕阅读器命名表格框，因此为必填。',
    columns: '按顺序排列的列。numeric 右对齐，wrap 允许长文本换行，mono 用于编号和代码。',
    rows: '每一行有自己的 id，单元格按列的 key 排放。',
    empty: '没有任何行时显示的自定义文字。',
    pinFirst: '其他列横向滚动时，第一列保持不动。用于比手机屏幕宽的表格。',
  },
  guidelines: {
    do: { numbers: '把数字列标记为 numeric，使数字对齐。', first: '把说明该行是什么的列放在第一列，固定时让它保持简短。' },
    dont: { phone: '手机上需要打开的简短列表不要用表格：请使用 DenseList。', surface: '不要在 surface 卡片上的表格里固定列：固定的行使用页面背景 --os-bg。' },
  },
  a11y: {
    keyboard: '表格框可以获得焦点，方向键可滚动它。',
    headers: '每一列都有表头，屏幕阅读器会连同单元格一起朗读。',
    pinned: '获得焦点的内容若被固定列遮住，会滚动到可见处。',
  },
  examples: {
    tasks: '任务',
  },
  previews: {
    tasks: '<Table label="任务" columns={[{ key: \'id\', header: \'ID\', mono: true }, { key: \'title\', header: \'标题\', wrap: true }, { key: \'status\', header: \'状态\' }, { key: \'hours\', header: \'工时\', numeric: true }]} rows={[{ id: \'31\', cells: { id: \'TASK-031\', title: \'MCP Sync Server\', status: <StatusBadge status="progress">进行中</StatusBadge>, hours: \'12.5\' } }]} />',
  },
} satisfies Translation<typeof english>
