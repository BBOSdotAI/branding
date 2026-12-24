import type { Translation } from '../doc-types.ts'
import type { doc as english } from './task-card.doc.ts'

export const doc = {
  description: '一项任务：ID、标题、负责人、优先级、截止日期和状态。子元素是链接形式的标题，它覆盖整张卡片。',
  props: {
    taskId: '人们提到这项任务时用的编号。',
    priority: '以 PriorityTag 显示。',
    due: '截止时间或完成时间，用文字表示。',
    overdue: '逾期多久，例如“逾期 2 天”。',
    owner: '负责人。只有在某一个人自己的任务列表中才可省略。',
    status: '以 StatusBadge 显示。只有在看板上、列标题已经说明时才可省略。',
    priorityLabel: '优先级的自定义文字。',
    statusLabel: '状态的自定义文字。',
    titleAs: '标题级别。外观不变。',
  },
  guidelines: {
    do: { link: '把一个链接作为子元素传入，例如 <Link href="/tasks/31">。点按卡片任意位置都会打开它。自己编写的链接组件必须把 className 传给 <a>。' },
    dont: { controls: '不要在卡片里放按钮或其他链接：标题链接盖在它们上面。' },
  },
  a11y: {
    link: '整张卡片只有一个 Tab 停靠点。链接以标题命名，焦点框围住卡片。',
    select: '链接下方的文字无法用鼠标选中。',
  },
  examples: {
    basic: '任务卡片',
    late: '看板上的逾期任务',
  },
  previews: {
    basic: '<TaskCard taskId="TASK-031" priority="p0" priorityLabel="P0 严重" statusLabel="进行中" due="今天 14:00 截止" owner="@member" status="progress"><a href="#task-031">MCP Sync Server</a></TaskCard>',
    late: '<TaskCard taskId="TASK-029" priority="p1" priorityLabel="P1 高" due="12/22 截止" owner="@member" overdue="已逾期 2 天"><a href="#task-029">账单导出</a></TaskCard>',
  },
} satisfies Translation<typeof english>
