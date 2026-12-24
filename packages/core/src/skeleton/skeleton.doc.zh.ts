import type { Translation } from '../doc-types.ts'
import type { doc as english } from './skeleton.doc.ts'

export const doc = {
  description: '为即将出现的内容占位的长条，让页面不会跳动。',
  props: {
    label: '正在加载什么，供屏幕阅读器使用：“正在加载任务”。',
    lines: '长条的数量。',
  },
  guidelines: {
    do: {
      shape: '放在内容将要出现的位置，例如 Card 里面。',
    },
    dont: {
      unknown: '结果的形状未知时不要使用，例如 agent 正在工作时。',
    },
  },
  a11y: {
    status: '它是一个带不可见文字的 status。并非所有屏幕阅读器都会朗读与文字同时出现的 status。',
    motion: '开启减弱动态效果时，长条不闪动。',
  },
  examples: {
    card: '加载中',
  },
  previews: {
    card: '<Card><Skeleton label="正在加载任务" /></Card>',
  },
} satisfies Translation<typeof english>
