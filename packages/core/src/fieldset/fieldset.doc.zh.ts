import type { Translation } from '../doc-types.ts'
import type { doc as english } from './fieldset.doc.ts'

export const doc = {
  description: '带名称的一组复选框或单选按钮，排成一行并自动换行。',
  props: {
    legend: '组的名称，始终可见。',
  },
  guidelines: {
    do: {
      question: '按这一组的内容命名，例如“显示任务”“需要审批”。',
      lock: '用 disabled 一次锁定里面的所有控件。被禁用的控件不会随表单提交，因此要在读取到值之后再锁定。',
    },
    dont: {
      single: '不要单独包住一个复选框：它自己的文字就够了。',
    },
  },
  a11y: {
    group: '屏幕阅读器会把 legend 和组内的控件一起朗读。',
  },
  examples: {
    group: '一组复选框',
  },
  previews: {
    group: '<Fieldset legend="通知"><Checkbox label="明天到期" defaultChecked /><Checkbox label="待审核" /></Fieldset>',
  },
} satisfies Translation<typeof english>
