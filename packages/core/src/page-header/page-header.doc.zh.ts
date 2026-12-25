import type { Translation } from '../doc-types.ts'
import type { doc as english } from './page-header.doc.ts'

export const doc = {
  description: '页面内容的开头：标题、一行小注或操作，以及一行筛选器。',
  props: {
    title: '页面的 h1。',
    titleAs: '页面已经有 h1 时（例如示例外层）用 h2。外观保持不变。',
    note: '标题旁的一行小字：时间段、数量、“示例数据”。',
    filters: '标题下方的一行，放用来缩小下方内容的控件。',
  },
  guidelines: {
    do: { first: '放在 main 里的最前面、TopBar 之下。children 是页面的操作，位于标题的另一端。' },
    dont: { twice: '不要在一个页面上放两个：每个都包含一个 h1。页面中的部分使用自己的 h2。' },
  },
  a11y: {
    heading: '标题就是页面的 h1。main 里的 header 不是地标区域。',
    narrow: '在窄屏上，小注、操作和筛选器各自换行。',
  },
  examples: {
    note: '带小注',
    actions: '带一个操作和一个筛选器',
  },
  previews: {
    note: '<PageHeader titleAs="h2" title="运行记录" note="示例数据" />',
    actions: '<PageHeader titleAs="h2" title="任务" filters={<Select label="状态" defaultValue="all"><option value="all">所有状态</option></Select>}><Button variant="primary">创建任务</Button></PageHeader>',
  },
} satisfies Translation<typeof english>
