import type { Translation } from '../doc-types.ts'
import type { doc as english } from './radio.doc.ts'

export const doc = {
  description: '从几个选项中选一个。className、style 和 hidden 传给外层的 label，ref 和其他属性传给 input。',
  props: {
    label: '圆点旁的文字。它是按钮的名称，点击文字也会选中。',
    name: 'name 相同的单选按钮属于同一个选择。',
  },
  guidelines: {
    do: {
      group: '把同一选择的单选按钮放进 Fieldset，并用 legend 说明在选什么。',
      preset: '用 defaultChecked 预先选中最安全的一项。',
    },
    dont: {
      long: '长列表不要用单选按钮：请使用 Select。',
    },
  },
  a11y: {
    arrows: '方向键在组内移动，Tab 离开该组，与浏览器一致。',
    touch: '在触摸屏上整行高度至少为 --os-touch（44px），即使主题设置了更矮的控件。',
  },
  examples: {
    scope: '单选按钮',
  },
  previews: {
    scope: '<Fieldset legend="显示任务"><Radio label="我的任务" name="scope" value="mine" defaultChecked /><Radio label="整个团队" name="scope" value="team" /></Fieldset>',
  },
} satisfies Translation<typeof english>
