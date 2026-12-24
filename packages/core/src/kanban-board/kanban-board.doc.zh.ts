import type { Translation } from '../doc-types.ts'
import type { doc as english } from './kanban-board.doc.ts'

export const doc = {
  description: '每种状态一列，并显示数量。看板横向滚动，页面不滚动。',
  props: {
    label: '为屏幕阅读器命名看板，因此为必填。',
    columns: '按顺序排列的列，每种状态一列。为每张卡片设置 key。statusLabel 是该状态的自定义文字。',
  },
  guidelines: {
    do: {
      all: '为每个在用的状态设置一列，包括 Blocked。',
      cards: '使用不带 status 的 TaskCard：列标题已经显示状态。',
    },
    dont: { particles: '不要在看板背后放粒子效果。' },
  },
  a11y: {
    keyboard: '看板可以获得焦点，方向键可滚动它。',
    headings: '每一列以写明状态的标题开头。',
    move: '看板不支持拖放。要移动卡片，请提供按钮或菜单。',
  },
  examples: {
    sprint: 'Sprint 看板',
  },
  previews: {
    sprint: '<KanbanBoard label="Sprint 看板" columns={[{ status: \'todo\', statusLabel: \'待办\', cards: [<TaskCard key="42" taskId="TASK-042" priority="p1" priorityLabel="P1 高" due="12/24 截止" owner="@member"><a href="#task-042">Telegram 任务 UX</a></TaskCard>] }, { status: \'done\', statusLabel: \'已完成\', cards: [] }]} />',
  },
} satisfies Translation<typeof english>
