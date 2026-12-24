import type { Translation } from '../doc-types.ts'
import type { doc as english } from './task-progress.doc.ts'

export const doc = {
  description: '一次运行进行到哪里，按真正完成的步骤计算。',
  props: {
    title: '任务名称。它也是进度条的名称。',
    done: '目前已完成的步骤数。',
    total: '总步骤数。为 0 或更小时不显示进度条。',
    unit: '计数单位的自定义文字。',
    icon: '自带尺寸的 svg，位于标题旁。',
    titleAs: '标题级别。外观不变。',
  },
  guidelines: {
    do: { real: '只有完成一步时才前进。' },
    dont: { guess: '总数未知时不要显示：改用 running 的 AgentStatus。' },
  },
  a11y: {
    bar: '进度条以标题命名并报告数值。上方也写出同样的数字。',
  },
  examples: {
    basic: '任务进度',
    unit: '使用自定义单位',
  },
  previews: {
    basic: '<TaskProgress title="竞品报告" unit="步" done={3} total={5} />',
    unit: '<TaskProgress title="发送发票" done={4} total={6} unit="张发票" />',
  },
} satisfies Translation<typeof english>
