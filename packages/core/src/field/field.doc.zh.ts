import type { Translation } from '../doc-types.ts'
import type { doc as english } from './field.doc.ts'

export const doc = {
  description: '控件周围的标签、提示和错误信息。Input、Textarea 和 Select 已内置这一部分。className、style 和 hidden 传给外层元素。children 是函数，因此只能在 Client Component 中使用。',
  props: {
    label: '控件的名称，始终可见。',
    hint: '控件下方的帮助文字。',
    error: '哪里错了以及如何修正。有错误时控件会标记为无效。',
    children: '渲染控件。把收到的属性展开到控件上。',
    id: '控件的 id。省略时自动生成。',
    'aria-describedby': '更多描述控件的文字，在错误和提示之后朗读。',
    'aria-invalid': '当提示信息在别处时，把控件标记为无效。',
  },
  guidelines: {
    do: {
      ownControl: '用于本包没有的控件，例如颜色选择框。',
      placeFix: '在错误信息中说明哪里错了以及如何修正。',
    },
    dont: {
      wrapTwice: '不要用它包裹 Input、Textarea 或 Select：它们自带标签。',
    },
  },
  a11y: {
    spread: '只有拿到 id、aria-describedby 和 aria-invalid，控件才有名称和描述。',
    focus: '控件获得焦点时会朗读它的错误。提交失败后，请把焦点移到第一个无效的控件。',
  },
  examples: {
    colour: '自定义控件',
  },
  previews: {
    colour: '<Field label="项目颜色" hint="显示在看板上。">{(control) => <input type="color" {...control} />}</Field>',
  },
} satisfies Translation<typeof english>
