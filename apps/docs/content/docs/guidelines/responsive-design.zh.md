<!-- en: e73064e1 -->
同一个页面要适用于手机、笔记本电脑和宽屏。从 360px 起设计，并在 320px 下检查：把 1280px 的窗口放大到 400% 时，用户看到的就是这个宽度。

## 随屏幕改变的内容

| 宽度 | 列数 | 会发生什么 |
|---|---|---|
| 手机 | 4 | 只有一列。原本在旁边的内容移到下方 |
| 640px 起 | 8 | 一行可以放下两张卡片 |
| 1024px 起 | 12 | 内容旁边可以放下侧栏 |
| 1920px 起 | 16 | 页面保持居中，不会拉伸 |

先写小屏幕，再用 `min-width` 逐步添加。媒体查询不能读取 CSS 变量，所以这些宽度以数字的形式写在你的 CSS 中。

```css
.cards { display: grid; gap: var(--os-space-4); }

@media (min-width: 640px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```

## 自动改变的内容

有些 Token 取决于设备。使用名称即可，尺寸会随之而来：

- `--os-size-display`、`--os-size-h1` 和 `--os-size-h2` 在手机上更小。
- `--os-control` 在使用鼠标时为 36px，在触摸屏上为 44px。
- 用户要求减少动效时，过渡时长为 0。

## 宽内容

页面绝不横向滚动。比屏幕更宽的内容在自己的框内滚动：

- [Table](/library/primitive/table) 和 [KanbanBoard](/library/component/kanban-board) 自带这个框。方向键可以滚动它。
- `pinFirst` 让宽表格的第一列始终可见。
- 在 grid 中写 `minmax(0, 1fr)`，不要写 `1fr`：否则一个很长的单词就会把页面撑开。
- 较长的地址或 id 用 `overflow-wrap: anywhere` 换行。

## 触控

- 在触摸屏上，可以按的内容至少高 44px。组件已经做到这一点。你自己编写的部分请使用 `--os-touch`。
- 任何内容都不能只靠悬停才能到达。[Tooltip](/library/primitive/tooltip) 只是对屏幕上已有内容的补充。
- 可以拖动的内容，也必须能用按钮或菜单移动。
- 三到五个主要区域可以放进屏幕底部的 [AppDock](/library/component/app-dock)。

## 需要检查的内容

1. 在 320px 下没有内容被截断，页面也不横向滚动。
2. 文字放大到 200% 时，每个字仍然可以看清。
3. 只用键盘操作时，固定栏绝不遮挡当前获得焦点的内容。
4. 在产品支持的最长的语言中，按钮和标签页仍然放得下。
5. 在真实的手机上：键盘弹出时，仍能看到字段和它的错误。

页面宽度和间距见[间距](/docs/foundations/spacing)。宽度之外还要测试什么，见[无障碍](/docs/guidelines/accessibility)。
