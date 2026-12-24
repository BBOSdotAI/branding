import type { Translation } from '../doc-types.ts'
import type { doc as english } from './badge.doc.ts'

export const doc = {
  description: '任务的状态。',
  props: {
    status: '决定圆点颜色和英文标签。',
    as: '在看板列标题处使用 h2。',
  },
  guidelines: {
    do: { words: '保留文字：圆点表示颜色，文字表示含义。' },
    dont: { priority: '不要用状态表示优先级：P0 不等于受阻。' },
  },
  a11y: {
    color: '颜色绝不是唯一的提示。',
  },
  examples: {
    all: '任务状态',
    translated: '其他语言',
  },
  previews: {
    all: '<><StatusBadge status="backlog">待规划</StatusBadge><StatusBadge status="progress">进行中</StatusBadge><StatusBadge status="done">已完成</StatusBadge></>',
    translated: '<StatusBadge status="review">审核中</StatusBadge>',
  },
} satisfies Translation<typeof english>
