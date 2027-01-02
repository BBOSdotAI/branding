<!-- en: 992c0e68 -->
人们打开列表，是为了找到一项或比较几项。筛选器放在上方，每行的名称排在最前，任何内容被隐藏时都要说明。请筛选上面的表格直到为空，然后清除筛选。

## 表格、列表还是看板

| 用户想要 | 使用 |
|---|---|
| 并排比较许多数值 | [`Table`](/library/primitive/table) |
| 打开一项，包括在手机上 | [`DenseList`](/library/component/dense-list) |
| 了解每个任务进行到哪里 | [`KanbanBoard`](/library/component/kanban-board) |
| 跟踪一次运行的步骤 | [`RunTimeline`](/library/component/run-timeline) |

## 列

- 说明该行是什么的列放在第一列。
- `numeric` 让数字右对齐，各位数字便能对齐。金额也是数字，并始终带上币种。
- `mono` 用于 id 和代码。`wrap` 允许长文字换行。
- 状态用 [StatusBadge](/library/component/badge)：一个圆点加一个词，绝不只用颜色。
- 要打开一行，就把它的名称做成链接。整行响应点击时，键盘无法到达。

```tsx
<Table label="Tasks" pinFirst columns={[{ key: 'title', header: 'Title' }, { key: 'hours', header: 'Hours', numeric: true }]} rows={rows} />
```

## 筛选与排序

`Table` 按你给出的顺序显示各行。请事先在你的代码或服务器上完成筛选和排序。

1. 把筛选器放进 [PageHeader](/library/component/page-header) 的 `filters`。每个筛选器都有可见的标签。
2. 在 `role="status"` 中说明还剩多少行，让屏幕阅读器播报变化。
3. 筛选条件改变后，回到第一页。
4. 把筛选、顺序和页码保存在地址中，这样返回按钮和分享的链接都能正常使用。

## 没有匹配时

保留筛选器和表头。把发生的情况和一个出口传给 `empty`：

```tsx
<Table label="Tasks" columns={columns} rows={[]} empty={<>No task matches. <Button size="sm" onClick={clear}>Clear filters</Button></>} />
```

完全没有任何行的列表是另一种状态：见[空、加载与错误](/docs/patterns/empty-loading-and-error)。

## 在手机上

- 较宽的表格在自己的框内滚动。页面不滚动。
- `pinFirst` 让第一列始终可见。请用在页面背景上，不要用在卡片上：固定的单元格使用页面的颜色。
- 如果只是一小列用来打开的内容，请用 `DenseList` 代替表格。

## 长列表

[Pagination](/library/primitive/pagination) 放在列表下方；所有内容一页就能放下时，不要显示它。页码从 1 开始。当行数多到没有人会全部读完时，请每次只向服务器请求一页。
