import type { Translation } from '../doc-types.ts'
import type { doc as english } from './empty-state.doc.ts'

export const doc = {
  description: '占据内容应在的位置：还没有内容，或内容加载失败。',
  props: {
    title: '用几个字说明发生了什么。',
    titleAs: '标题级别：紧接在页面的 h1 之下时用 h2。外观保持不变。',
    icon: '自带尺寸的 svg，通常为 24px。用 aria-hidden 对屏幕阅读器隐藏它。',
    action: '用户接下来可以做的事。',
  },
  guidelines: {
    do: {
      next: '列表为空时，说明为什么是空的以及接下来做什么。',
      error: '出错时，说明发生了什么、数据是否丢失，并提供重试按钮。',
    },
    dont: {
      loading: '数据还在加载时不要显示它：请使用 Skeleton。',
    },
  },
  a11y: {
    alert: '出错时传入 role="alert"，出现时就会被朗读。',
  },
  examples: {
    empty: '空状态',
    error: '错误',
  },
  previews: {
    empty: '<EmptyState title="还没有任务" action={<Button variant="primary">创建任务</Button>}>创建第一个任务，或向 Telegram 机器人发送一个。</EmptyState>',
    error: '<EmptyState role="alert" title="任务未能加载" action={<Button>重试</Button>}>无法连接服务器。你的数据是安全的。</EmptyState>',
  },
} satisfies Translation<typeof english>
