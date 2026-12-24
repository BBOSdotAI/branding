import type { Translation } from '../doc-types.ts'
import type { doc as english } from './particle-canvas.doc.ts'

export const doc = {
  description: '88OS 的点阵场，用于首屏、加载状态或空状态。未设尺寸时占满宽度，高 200px。',
  props: {
    mode: 'wave 用于首屏，attract 用于接收，disperse 用于增长，orbit 用于处理中，sphere 用于等待智能体。切换模式时从旧形状渐变过来。',
    count: '点的数量，最多 2000。较小的画布画得更少。',
  },
  guidelines: {
    do: { one: '一屏只放一个画布。' },
    dont: { data: '不要放在密集数据后面，也不要用它代替产品图片或真实数据。' },
  },
  a11y: {
    decoration: '屏幕阅读器会跳过它：请在旁边用文字说明正在发生什么。',
    motion: '减少动画时只显示一帧静止画面。移出屏幕或标签页隐藏时也会停止。',
  },
  examples: {
    hero: '首屏',
    waiting: '等待智能体',
  },
  previews: {
    waiting: '<EmptyState title="Agent 正在工作" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>报告会显示在这里。</EmptyState>',
  },
} satisfies Translation<typeof english>
