import type { Translation } from '../doc-types.ts'
import type { doc as english } from './textarea.doc.ts'

export const doc = {
  description: '用户输入的多行文字。className、style 和 hidden 传给外层元素，ref 和其他属性传给 textarea。',
  props: {
    label: '输入框的名称，始终可见。',
    hint: '输入框下方的帮助文字。',
    error: '哪里错了以及如何修正。有错误时输入框会标记为无效。',
  },
  guidelines: {
    do: {
      long: '当回答可能超过一行时使用，例如填写原因。',
    },
    dont: {
      placeholder: '不要用占位文字代替标签：用户一输入它就消失了。',
    },
  },
  a11y: {
    description: '错误信息和提示依次作为输入框的描述。',
    touch: '在触摸屏上文字至少 16px，避免 iOS 缩放页面。',
  },
  examples: {
    reason: '多行输入框',
  },
  previews: {
    reason: '<Textarea label="拒绝理由" name="reason" placeholder="还没有针对断网情况的测试。" />',
  },
} satisfies Translation<typeof english>
