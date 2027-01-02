import type { Translation } from '../doc-types.ts'
import type { doc as english } from './select.doc.ts'

export const doc = {
  description: '从列表中选择一项，使用浏览器自带的下拉框。把 option 元素放在里面。className、style 和 hidden 传给外层元素，ref 和其他属性传给 select。',
  props: {
    label: '下拉框的名称，始终可见。',
    hint: '下拉框下方的帮助文字。',
    error: '哪里错了以及如何修正。有错误时下拉框会标记为无效。',
    size: '高 28、36 或 44px。在触摸屏上每种尺寸至少 44px。传入数字时，它是浏览器的 size 属性，以行计。',
  },
  guidelines: {
    do: {
      many: '当列表太长、不适合单选按钮时使用。',
    },
    dont: {
      few: '不要用它在用户需要比较的两三项之间做选择：请使用单选按钮。',
    },
  },
  a11y: {
    native: '列表由浏览器绘制，键盘和屏幕阅读器的用法与其他地方一致。',
    touch: '在触摸屏上下拉框高度至少为 --os-touch（44px），文字至少 16px。',
  },
  examples: {
    priority: '下拉框',
  },
  previews: {
    priority: '<Select label="优先级" name="priority" defaultValue="P2"><option value="P0">P0 严重</option><option value="P1">P1 高</option><option value="P2">P2 普通</option><option value="P3">P3 低</option></Select>',
  },
} satisfies Translation<typeof english>
