import type { Translation } from '../doc-types.ts'
import type { doc as english } from './dense-list.doc.ts'

export const doc = {
  description: '可打开项目的列表。在手机上比表格更快。',
  props: {
    items: '每行一个链接；每个 href 只使用一次。lead 是编号或代码，note 是第二行，badge 位于行尾，current 标记在列表旁打开的那一行，render 接收路由器的链接。',
  },
  guidelines: {
    do: { name: '用 aria-label 为列表命名，或在上方放一个标题。' },
    dont: { actions: '不要在 badge 里放按钮：整行就是一个链接。' },
  },
  a11y: {
    keyboard: '每一行是一个 Tab 停靠点，焦点环围绕整行。',
    touch: '每一行高度至少为 --os-touch（44px）。',
  },
  examples: {
    tasks: '任务',
    approvals: '第二行与选中行',
  },
  previews: {
    tasks: '<DenseList aria-label="任务" items={[{ href: \'#task-042\', lead: \'TASK-042\', title: \'Telegram 任务 UX\', badge: <StatusBadge status="todo">待办</StatusBadge> }, { href: \'#task-031\', lead: \'TASK-031\', title: \'MCP Sync Server\', badge: <StatusBadge status="progress">进行中</StatusBadge> }]} />',
    approvals: '<DenseList aria-label="等待批准" items={[{ href: \'#r12\', title: \'在公司主页发布 12 篇帖子\', note: \'Publish Agent · 12月24日 17:00 到期\', current: true }, { href: \'#r15\', title: \'发送 80 封续约邮件\', note: \'Sales Agent · 12月26日 09:00 到期\' }]} />',
  },
} satisfies Translation<typeof english>
