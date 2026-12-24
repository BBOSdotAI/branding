import type { Translation } from '../doc-types.ts'
import type { doc as english } from './priority-tag.doc.ts'

export const doc = {
  description: '任务的重要程度。',
  props: {
    priority: '决定颜色和英文标签。',
  },
  guidelines: {
    do: { words: '替换文字时保留 P 编号：人们靠它比较任务。' },
    dont: { status: '不要用它表示工作进展到哪一步：请使用 StatusBadge。' },
  },
  a11y: {
    color: '文字本身说明了优先级，颜色不是唯一的提示。',
  },
  examples: {
    all: '任务优先级',
    translated: '其他语言',
  },
  previews: {
    all: '<><PriorityTag priority="p0">P0 严重</PriorityTag><PriorityTag priority="p1">P1 高</PriorityTag><PriorityTag priority="p2">P2 普通</PriorityTag><PriorityTag priority="p3">P3 低</PriorityTag></>',
    translated: '<PriorityTag priority="p1">P1 高</PriorityTag>',
  },
} satisfies Translation<typeof english>
