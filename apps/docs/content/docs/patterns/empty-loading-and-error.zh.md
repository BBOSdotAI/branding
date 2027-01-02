<!-- en: 4edfce33 -->
列表不只是它的各行。数据到来之前、没有数据时，以及加载失败时，同一个位置必须把情况说清楚。请切换上面列表的各种状态。

## 一个列表的五种状态

| 状态 | 那里显示什么 | 它说明什么 |
|---|---|---|
| 加载中 | [`Skeleton`](/library/primitive/skeleton) | 什么内容即将到来 |
| 尚无内容 | 带操作的 [`EmptyState`](/library/component/empty-state) | 为什么是空的，以及如何添加第一项 |
| 没有匹配 | [`Table`](/library/primitive/table) 的 `empty` 内容 | 筛选隐藏了所有行，以及如何清除 |
| 错误 | 带 `role="alert"` 的 `EmptyState` | 发生了什么、数据是否丢失，以及“重试” |
| 有数据行 | 列表本身 | |

在数据中就要把它们分开。如果两者都是 `[]`，空列表和加载失败的列表看起来完全一样。

```tsx
type Tasks = { state: 'loading' } | { state: 'failed' } | { state: 'ready', rows: Task[] }
```

## 加载中

- 把 `Skeleton` 放在各行将要出现的位置，页面就不会跳动。`lines` 是横条的数量。
- 它的 `label` 告诉屏幕阅读器正在加载什么：“正在加载任务”。
- Agent 工作时不要用它：没有人知道结果是什么样子。请用 [RunTimeline](/library/component/run-timeline) 显示已完成的步骤。
- 页面的标题和筛选器留在原处。只有列表在等待。

## 尚无内容

```tsx
<EmptyState title="No tasks yet" action={<Button variant="primary">Create task</Button>}>
  Create the first task, or send one to the Telegram bot.
</EmptyState>
```

如果当前页面不能创建，就说明怎样才会出现第一项，并去掉操作。数据还在加载时，不要显示空状态。

## 错误

在内容所在的位置说明，并让页面的其他部分继续工作。“无法连接服务器。你的数据是安全的。”回答了用户的第一个疑问。按钮会重新请求，等待时显示 `Skeleton`。

需要处理的错误绝不用轻提示：轻提示会自动消失。表单内部的失败就留在[表单里](/docs/patterns/forms)。

## 未知不等于零

没有取到的值写作“n/a”，没有数值的进度条传入 `null`。写成 0 会被当作事实。这条规则见[组件](/docs/components/components#unknown-is-not-zero)。

[运行历史](/library/screen/run-history)包含没有数据行的四种状态，是一个可以复制的页面。
