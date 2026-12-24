import type { Translation } from '../doc-types.ts'
import type { doc as english } from './tag.doc.ts'

export const doc = {
  description: '中性标签，如项目、团队或版本。也用来标记逾期。',
  props: {
    overdue: '已过截止日期：标签反色显示。',
  },
  guidelines: {
    do: { words: '逾期标签要写明迟了多久，例如“逾期 2 天”。' },
    dont: { status: '不要用它表示状态或优先级：请使用 StatusBadge 或 PriorityTag。' },
  },
  a11y: {
    color: '含义由文字传达，而不是外观。',
  },
  examples: {
    labels: '标签',
    overdue: '逾期',
  },
  previews: {
    overdue: '<Tag overdue>已逾期 2 天</Tag>',
  },
} satisfies Translation<typeof english>
