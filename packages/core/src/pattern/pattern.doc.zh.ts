import type { Translation } from '../doc-types.ts'
import type { doc as english } from './pattern.doc.ts'

export const doc = {
  description: '六种像素图案，用于封面、幻灯片或章节分隔。每种只表达一个含义。',
  props: {
    name: 'matrix 表示结构，field 表示智能，dither 表示计算，orbital 表示编排，radial 表示分发，cluster 表示协作。',
  },
  guidelines: {
    do: { meaning: '按页面要表达的意思选择，而不是按图案的样子。' },
    dont: { several: '一屏最多一个图案，放在文字旁边，绝不放在文字后面。不要与粒子效果同时使用。' },
  },
  a11y: {
    decoration: '屏幕阅读器会跳过它：请用文字说明含义。',
    colour: '它使用文字颜色，强制颜色模式下也一样。',
  },
  examples: {
    meaning: '一个智能体指挥其他智能体',
    small: '较小尺寸',
  },
} satisfies Translation<typeof english>
