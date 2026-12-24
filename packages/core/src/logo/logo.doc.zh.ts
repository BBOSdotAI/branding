import type { Translation } from '../doc-types.ts'
import type { doc as english } from './logo.doc.ts'

export const doc = {
  description: '点阵标志与 88OS 字样。font-size 设定大小，color 设定颜色。',
  props: {
    markOnly: '只显示点阵标志，用于狭窄处或方形位置。屏幕阅读器仍会读出文字。',
  },
  guidelines: {
    do: { space: '四周至少留出数字“8”高度的空白，并保持高对比：深底浅色或浅底深色。' },
    dont: { redraw: '不要弯曲、描边或加发光效果，也不要用字体或圆点另做一个。' },
  },
  a11y: {
    name: '标志仅为装饰：屏幕阅读器只读一次 88OS。',
    link: '作为链接时，给链接一个控件的高度，就像 TopBar 的 brand。',
  },
  examples: {
    sizes: '小号、大号与单独标志',
    bar: '在顶部栏中',
  },
} satisfies Translation<typeof english>
