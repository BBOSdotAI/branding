import type { Translation } from '../doc-types.ts'
import type { doc as english } from './line-chart.doc.ts'

export const doc = {
  description: '以折线显示一个随时间变化的数字，下方附有数据表。',
  props: {
    title: '所统计的内容。',
    summary: '最先要读的数字。',
    label: '图形向屏幕阅读器说明的内容，因此为必填：说明数字、时间段和趋势。',
    points: '按时间顺序排列。数值为 0 或更大；null 表示折线中断。标签越长，图下显示的标签越少。',
    max: 'y 轴的上限，例如百分比用 100。不填时取大于最大值的整数。',
    dataLabel: '打开表格的那一行的自定义文字。',
    labelHeader: '表格中标签列的表头，例如日期。',
    valueHeader: '表格中数值列的表头。',
  },
  guidelines: {
    do: { summary: '在 summary 中写出最新值或总数，让人不必从折线上读取。' },
    dont: { series: '不要用它比较多个系列或无关的数量：它只绘制一条随时间变化的线。' },
  },
  a11y: {
    table: '同样的数字在表格中，可用键盘、触摸屏和屏幕阅读器打开。',
    pointer: '指针或手指移到图上时，会显示最近一点的数值。这只是捷径，表格中有全部数字。',
    colours: '在强制颜色模式下折线仍然可见。',
  },
  examples: {
    week: '一周',
    gap: '某天没有数据',
  },
  previews: {
    week: '<LineChart title="任务完成量" summary="周日完成 17 个" label="每天完成的任务数，从周一的 8 个到周日的 17 个" labelHeader="星期" valueHeader="已完成" dataLabel="查看数据" points={[{ label: \'周一\', value: 8 }, { label: \'周二\', value: 11 }, { label: \'周三\', value: 10 }, { label: \'周四\', value: 14 }, { label: \'周五\', value: 13 }, { label: \'周六\', value: 6 }, { label: \'周日\', value: 17 }]} />',
    gap: '<LineChart title="成功率" label="每天的成功率，缺少周二的数据" dataLabel="查看数据" labelHeader="项目" valueHeader="数值" max={100} points={[{ label: \'周一\', value: 92 }, { label: \'周二\', value: null }, { label: \'周三\', value: 97 }]} />',
  },
} satisfies Translation<typeof english>
