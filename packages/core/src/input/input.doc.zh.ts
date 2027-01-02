import type { Translation } from '../doc-types.ts'
import type { doc as english } from './input.doc.ts'

export const doc = {
  description: '用户输入的一行文字。className、style 和 hidden 传给外层元素，ref 和其他属性传给 input。',
  props: {
    label: '输入框的名称，始终可见。',
    hint: '输入框下方的帮助文字。',
    error: '哪里错了以及如何修正。有错误时输入框会标记为无效。',
    size: '高 28、36 或 44px。在触摸屏上每种尺寸至少 44px。传入数字时，它是浏览器的 size 属性，以字符计。',
    start: '文字前的图标或单位。',
    end: '文字后的单位、按键或小按钮。',
  },
  guidelines: {
    do: {
      type: '设置 type 和 autoComplete，让手机显示合适的键盘并自动填写已知内容。',
      fix: '在错误信息中说明哪里错了以及如何修正：“请按日/月/年填写，例如 28/02/2026。”',
    },
    dont: {
      placeholder: '不要用占位文字代替标签：用户一输入它就消失了。',
      choice: '不要用它做复选框或单选按钮。',
    },
  },
  a11y: {
    description: '错误信息和提示依次作为输入框的描述。',
    focus: '提交失败后，请把焦点移到第一个无效的输入框，让它的错误被朗读。',
    touch: '在触摸屏上输入框高度至少为 --os-touch（44px），文字至少 16px，避免 iOS 缩放页面。',
  },
  examples: {
    hint: '文本输入框',
    error: '有错误的输入框',
    unit: '带单位',
    sizes: '尺寸',
  },
  previews: {
    hint: '<Input label="任务标题" name="title" placeholder="MCP Sync Server" hint="尽量简短。" />',
    error: '<Input label="截止日期" name="due" defaultValue="31/02/2026" error="该日期不存在。请按 日/月/年 输入，例如 28/02/2026。" />',
    unit: '<Input label="税率" name="tax" inputMode="decimal" defaultValue="10" end="%" />',
    sizes: '<><Input size="sm" label="小" /><Input label="中" /><Input size="lg" label="大" /></>',
  },
} satisfies Translation<typeof english>
