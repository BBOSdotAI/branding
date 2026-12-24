import type { Translation } from '../doc-types.ts'
import type { doc as english } from './kpi-tile.doc.ts'

export const doc = {
  description: '一个重要的数字，以及它的变化。',
  props: {
    label: '统计的是什么。',
    value: '数字本身，格式由项目决定。',
    change: '变化了多少，以及与哪个时间段相比。',
  },
  guidelines: {
    do: { period: '说明变化是和哪个时间段相比。' },
    dont: { colour: '不要给上升或下降上色：多不一定是好。' },
  },
  a11y: {
    order: '按显示顺序朗读：统计项、数字、变化。',
  },
  examples: {
    basic: '数字和变化',
    alone: '只有数字',
  },
  previews: {
    basic: '<KpiTile label="未完成任务" value="128" change="较上周 +8" />',
    alone: '<KpiTile label="受阻" value={6} />',
  },
} satisfies Translation<typeof english>
