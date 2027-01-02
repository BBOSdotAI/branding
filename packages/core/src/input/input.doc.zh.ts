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
    status: '对输入值的检查结果，以标记显示在末尾。有错误时以错误为准。请从首次渲染起就传入，没有结果时传 undefined：之后再添加会生成新的输入框并丢失焦点。',
    checkingLabel: 'status="checking" 时屏幕阅读器读出的文字。',
    validLabel: 'status="valid" 时屏幕阅读器读出的文字。',
    clearable: '添加一个清空按钮，清空后焦点回到输入框。只有在有内容可清空时才显示。',
    clearLabel: '该按钮的名称。',
  },
  guidelines: {
    do: {
      type: '设置 type 和 autoComplete，让手机显示合适的键盘并自动填写已知内容。',
      fix: '在错误信息中说明哪里错了以及如何修正：“请按日/月/年填写，例如 28/02/2026。”',
    },
    dont: {
      placeholder: '不要用占位文字代替标签：用户一输入它就消失了。',
      everything: '不要检查不可能出错的输入框。当答案来自别处时使用 status，例如名称是否可用。',
      choice: '不要用它做复选框或单选按钮。',
    },
  },
  a11y: {
    status: '检查开始以及输入正确时，屏幕阅读器会读出。标记本身不会被读出。',
    description: '错误信息和提示依次作为输入框的描述。',
    focus: '提交失败后，请把焦点移到第一个无效的输入框，让它的错误被朗读。',
    touch: '在触摸屏上输入框高度至少为 --os-touch（44px），文字至少 16px，避免 iOS 缩放页面。',
  },
  examples: {
    hint: '文本输入框',
    error: '有错误的输入框',
    unit: '带单位',
    status: '检查时和检查后',
    clear: '带清空按钮',
    sizes: '尺寸',
  },
  previews: {
    hint: '<Input label="任务标题" name="title" placeholder="MCP Sync Server" hint="尽量简短。" />',
    error: '<Input label="截止日期" name="due" defaultValue="31/02/2026" error="该日期不存在。请按 日/月/年 输入，例如 28/02/2026。" />',
    unit: '<Input label="税率" name="tax" inputMode="decimal" defaultValue="10" end="%" />',
    status: '<><Input label="地址" start="88os.ai/" status="checking" checkingLabel="正在检查" defaultValue="task-os" /><Input label="地址" start="88os.ai/" status="valid" validLabel="有效" defaultValue="task-os" hint="该地址可用。" /></>',
    clear: '<Input label="查找" type="search" defaultValue="季度报告" clearable clearLabel="清空" />',
    sizes: '<><Input size="sm" label="小" /><Input label="中" /><Input size="lg" label="大" /></>',
  },
} satisfies Translation<typeof english>
