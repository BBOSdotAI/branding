import type { Translation } from '../doc-types.ts'
import type { doc as english } from './particle-canvas.doc.ts'

export const doc = {
  description: '88OS 的点阵场，用于首屏、加载状态或空状态。未设尺寸时占满宽度，高 200px。',
  props: {
    mode: 'wave 用于首屏，attract 用于接收，disperse 用于增长，orbit 用于处理中，sphere 用于等待智能体。切换模式时从旧形状渐变过来。',
    shape: '用一个图形代替 mode。点会避开指针，按下时散开。后六个是 Pattern 的图形。传入函数时由它给出每个点的位置：x 和 y 以中心为原点，从 -1 到 1，y 向下；z 从 -1（远）到 1（近）。time 以秒为单位。',
    state: '语音智能体正在做什么。需要 shape。无论 shape 是什么，thinking 都是四个球。',
    spread: '从 0 到 1：点逐渐散开并变淡，例如在页面滚动时。需要 shape。',
    paused: '让点停在原处。更换图形或颜色时仍会重画。',
    count: '点的数量，最多 2000，有 shape 时最多 5000。较小的画布画得更少。',
  },
  guidelines: {
    do: {
      one: '一屏只放一个画布。',
      even: '自定义图形时，把点排成均匀的行：随机摆放会结块。把函数放在组件之外。',
    },
    dont: { data: '不要放在密集数据后面，也不要用它代替产品图片或真实数据。' },
  },
  a11y: {
    decoration: '屏幕阅读器会跳过它：请在旁边用文字说明正在发生什么。',
    motion: '减少动画时只显示一帧静止画面。移出屏幕或标签页隐藏时也会停止。',
    pause: '只要还在屏幕上它就一直在动，所以请提供一个设置 paused 的按钮。',
  },
  examples: {
    hero: '首屏',
    voice: '语音智能体',
    figure: '品牌图形',
    own: '自定义图形',
    waiting: '等待智能体',
  },
  previews: {
    waiting: '<EmptyState title="Agent 正在工作" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>报告会显示在这里。</EmptyState>',
  },
} satisfies Translation<typeof english>
