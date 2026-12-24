import type { Translation } from '../doc-types.ts'
import type { doc as english } from './reveal.doc.ts'

export const doc = {
  description: '子元素依次上升出现：在视口内时立即出现，否则滚动到时出现。用于营销页面。',
  props: {},
  guidelines: {
    do: { layout: '用 className 或 style 排版子元素：每个子元素都包在自己的元素里。' },
    dont: { product: '不要在产品内部使用，那里的动画只用于说明状态变化。' },
  },
  a11y: {
    reach: '内容只用 opacity 隐藏，键盘和屏幕阅读器仍可到达，获得焦点时即显示。',
    motion: '减少动画或打印时内容直接显示。没有脚本时内容也会出现。',
  },
  examples: {
    cards: '三张卡片',
  },
  previews: {
    cards: '<Reveal style={{ display: \'grid\', gap: 16 }}><Card title="分配">把工作交给人或 Agent。</Card><Card title="审核">管理员批准工作。</Card><Card title="报告">报告发送到 Telegram。</Card></Reveal>',
  },
} satisfies Translation<typeof english>
