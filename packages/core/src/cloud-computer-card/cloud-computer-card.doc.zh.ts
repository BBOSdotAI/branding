import type { Translation } from '../doc-types.ts'
import type { doc as english } from './cloud-computer-card.doc.ts'

export const doc = {
  description: '一台机器用了多少：CPU、内存和存储。',
  props: {
    name: '机器名称。',
    cpu: '使用百分比，0 到 100。未知时传 null 或 undefined。',
    memory: '同 cpu。',
    storage: '同 cpu。',
    labels: '自定义文字。unknown 默认为 n/a。',
    icon: '自带尺寸的 svg，位于名称旁。',
    titleAs: '标题级别。外观不变。',
  },
  guidelines: {
    do: { unknown: '数值未知时传 null：空的进度条会被理解为 0。' },
    dont: { colour: '不要给满格的进度条上色：数字已经说明了。' },
  },
  a11y: {
    bar: '每个进度条以所测项目命名并报告数值。旁边写出百分比。',
  },
  examples: {
    basic: '云电脑',
    unknown: '含未知数值',
  },
  previews: {
    basic: '<CloudComputerCard labels={{ cpu: \'CPU\', memory: \'内存\', storage: \'存储\', unknown: \'无数据\' }} name="Cloud Computer 01" cpu={32} memory={68} storage={24} />',
    unknown: '<CloudComputerCard labels={{ cpu: \'CPU\', memory: \'内存\', storage: \'存储\', unknown: \'无数据\' }} name="Cloud Computer 02" cpu={6} memory={100} storage={null} />',
  },
} satisfies Translation<typeof english>
