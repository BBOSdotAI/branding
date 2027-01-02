import type { Translation } from '../doc-types.ts'
import type { doc as english } from './tabs.doc.ts'

export const doc = {
  description: '同一份数据的另一种视图：从一排标签页中选择，一次显示一个面板。',
  props: {
    tabs: '每一项是一个标签页及其面板。未显示的面板不在页面上，因此在其中输入的内容会丢失。',
    label: '为屏幕阅读器命名标签页列表，因此为必填。',
    value: '当前打开的标签页，当由项目保存该值时使用。',
    defaultValue: '首次渲染时打开的标签页。',
    onValueChange: '用户选择标签页时调用。',
    look: '在打开的标签页后面显示滑块，或在下方显示一条线，适合页面顶部的标签页。',
  },
  guidelines: {
    do: { same: '标签页用于同一数据的不同视图：看板、列表、时间线。' },
    dont: {
      pages: '不要用标签页切换页面或 URL：请使用链接。',
      typing: '不要把一个表单分到多个标签页：打开另一个面板时，已输入的内容会丢失。',
    },
  },
  a11y: {
    keyboard: 'Tab 键进入当前打开的标签页，方向键、Home 和 End 切换标签页，再按 Tab 进入其面板。',
    contrast: '当前标签页有自己的底色，在高对比度模式下四周有边线。',
  },
  examples: {
    views: '任务视图',
  },
  previews: {
    views: '<Tabs label="任务视图" tabs={[{ value: \'board\', label: \'看板\', content: \'看板内容\' }, { value: \'list\', label: \'列表\', content: \'列表内容\' }]} />',
  },
} satisfies Translation<typeof english>
