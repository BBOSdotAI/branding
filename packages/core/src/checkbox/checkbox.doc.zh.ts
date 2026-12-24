import type { Translation } from '../doc-types.ts'
import type { doc as english } from './checkbox.doc.ts'

export const doc = {
  description: '打开或关闭一个选项。className、style 和 hidden 传给外层的 label，ref 和其他属性传给 input。',
  props: {
    label: '方框旁的文字。它是方框的名称，点击文字也会勾选。',
  },
  guidelines: {
    do: {
      positive: '标签写勾选后会发生什么，例如“通知负责人”。',
      group: '把相关的复选框放进带 legend 的 Fieldset。',
    },
    dont: {
      oneOf: '不要用复选框做几选一：请使用单选按钮。',
    },
  },
  a11y: {
    name: '方框旁的文字就是它的名称。',
    touch: '在触摸屏上整行高度至少为 --os-touch（44px），即使主题设置了更矮的控件。',
  },
  examples: {
    notify: '复选框',
  },
  previews: {
    notify: '<Checkbox label="通过 Telegram 通知负责人" name="notify" defaultChecked />',
  },
} satisfies Translation<typeof english>
