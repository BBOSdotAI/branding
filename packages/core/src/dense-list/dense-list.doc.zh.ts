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
} satisfies Translation<typeof english>
