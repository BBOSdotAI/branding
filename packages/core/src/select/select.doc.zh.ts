import type { Translation } from '../doc-types.ts'
import type { doc as english } from './select.doc.ts'

export const doc = {
  description: '从列表中选择一项。里面放 option 元素时，它是浏览器自带的下拉框，ref 和其他属性传给 select。传入 options 时，它是一个按钮加上由我们绘制的列表，ref 传给按钮。className、style 和 hidden 传给外层元素。',
  props: {
    label: '下拉框的名称，始终可见。',
    hint: '下拉框下方的帮助文字。',
    error: '哪里错了以及如何修正。有错误时下拉框会标记为无效。',
    size: '高 28、36 或 44px。在触摸屏上每种尺寸至少 44px。传入数字时，它是浏览器的 size 属性，以行计。',
    options: '由我们绘制的列表的各行，可以分组：标签下的一行说明、末尾的简短信息、前面 16px 的 svg。使用 option 元素时不要传。除 name、disabled 和 required 外，下面的属性只与它一起生效。',
    value: '当前选中的值，由你的代码保存时使用。null 表示未选择。',
    defaultValue: '初始选中的值。',
    onValueChange: '选中新值时调用。',
    placeholder: '未选择时显示的文字。',
    name: '以此名称随表单提交该值。',
    disabled: '无法选择。',
    required: '未选择时表单不会提交。',
    container: '列表挂载的位置，用于只对页面一部分应用主题。传 ref，不要传 ref.current。',
  },
  guidelines: {
    do: {
      many: '当列表太长、不适合单选按钮时使用。',
      plain: '每行只有文字时使用 option 元素，尤其是在手机上：浏览器会显示自己的选择器。当一行需要说明、信息或图标时使用 options。',
    },
    dont: {
      few: '不要用它在用户需要比较的两三项之间做选择：请使用单选按钮。',
      search: '不要用于超过约二十个选项：请使用可以输入查找的 Combobox。',
    },
  },
  a11y: {
    native: '使用 option 元素时，列表由浏览器绘制，键盘和屏幕阅读器的用法与其他地方一致。',
    keyboard: '使用 options 时：方向键、Home 和 End 移动，输入文字跳到对应行，Enter 选择，Escape 关闭并归还焦点。',
    touch: '在触摸屏上下拉框高度至少为 --os-touch（44px），文字至少 16px。',
  },
  examples: {
    priority: '下拉框',
    options: '带分组和说明',
  },
  previews: {
    priority: '<Select label="优先级" name="priority" defaultValue="P2"><option value="P0">P0 严重</option><option value="P1">P1 高</option><option value="P2">P2 普通</option><option value="P3">P3 低</option></Select>',
    options: '<Select label="模型" name="model" defaultValue="balanced" options={[{ label: \'日常\', options: [{ value: \'fast\', label: \'快速\', description: \'简短回答和小修改\', meta: \'8k\' }, { value: \'balanced\', label: \'均衡\', description: \'大多数任务\', meta: \'32k\' }] }, { label: \'长任务\', options: [{ value: \'deep\', label: \'深度\', description: \'计划、审查和长文件\', meta: \'128k\' }, { value: \'private\', label: \'深度，私有\', description: \'当前套餐不包含\', meta: \'128k\', disabled: true }] }]} />',
  },
} satisfies Translation<typeof english>
