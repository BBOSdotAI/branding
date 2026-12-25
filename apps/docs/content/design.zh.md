# 88OS

## 概览 <!-- en: b184c834 -->

88OS 是一套操作系统，用于由人和 AI Agent 共同完成的工作。它的风格智能、精确、沉静、有条理、可扩展：黑与白、细线条、充足的留白，以及作为品牌信号的点阵场。

每项界面工作的步骤：

1. 阅读 DESIGN.md。
2. 在 Component reference 中找到能完成该工作的组件，从它的示例开始。
3. 只使用 `@88os/core` 的组件和 `--os-*` 变量。绝不自创颜色、圆角、字体或效果。缺少什么就提出来问。
4. 报告完成之前，只用键盘并在 320px 宽度下检查页面。

`@88os/core` 是 React 19 组件库，用 `npm install @88os/core` 安装。应用只需引入一次它的样式，并加载三种字体；以下是 Next.js 的根布局：

```tsx
import '@88os/core/base.css' // optional: the background, text and focus of the page
import '@88os/core/styles.css'
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from 'next/font/google'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
// <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
```

不使用 Next.js 时，用 Google Fonts 链接加载 Inter、Plus Jakarta Sans 和 IBM Plex Mono。主题是一个在 `:root` 上设置 `--os-*` 变量的 CSS 文件。

## 颜色 <!-- en: 395834b1 -->

- 每个屏幕的 90–95% 是黑、白和灰。只有任务状态、Agent 状态和优先级使用彩色。没有强调色，也没有浅色主题。
- `bg` 是页面背景，`surface` 是卡片、弹出层或看板的列，`surface-raised` 是高亮的行或小标签。任务卡片使用 `bg` 加边框。
- `text` 是主要文字和主按钮。`muted` 是辅助文字。
- `border` 用于分隔区域。`border-strong` 是输入框和次要按钮的边框，因为它必须看得清。
- 文字的对比度至少为 4.5:1，圆点和控件边框至少为 3:1。
- 状态始终由彩色圆点加文字标签组成，绝不只用颜色。标签使用 `text` 或 `muted`；状态颜色不是文字颜色。

| 状态 | Token | `status` | 含义 |
|---|---|---|---|
| 待规划 | `status-backlog` | `backlog` | 尚未排期 |
| 待办 | `status-todo` | `todo` | 可以开始 |
| 进行中 | `status-progress` | `progress` | 正在处理 |
| 审核中 | `status-review` | `review` | 等待批准 |
| 已完成 | `status-done` | `done` | 已获批准 |
| 受阻 | `status-blocked` | `blocked` | 无法继续 |

| 优先级 | Token | `priority` | 含义 |
|---|---|---|---|
| P0 严重 | `priority-p0` | `p0` | 立即处理 |
| P1 高 | `priority-p1` | `p1` | 优先处理 |
| P2 普通 | `priority-p2` | `p2` | 按正常顺序 |
| P3 低 | `priority-p3` | `p3` | 可以等待 |

- 优先级不是状态：P0 表示影响程度，“受阻”表示工作无法继续，“已逾期”表示已超过截止日期。“已逾期”要作为单独的文字提示，放在日期旁边。
- 给优先级标签、细边框或图标上色。绝不把整张卡片填成红色。
- `priority-p0` 也是错误文字和破坏性操作的颜色。其他内容一律不上色，KPI 的变化也不例外。
- 图表使用白色和灰色。用标签、线型或深浅来区分各个数据系列。

Agent 状态表示 Agent 或它的一次运行正在做什么。它不是任务状态，而且只有下面这九种。写成 `<AgentStatus state="running" />`，或者在工作流图中把 `state` 传给 `AgentNode`。圆点使用状态 Token；只有“运行中”会闪动。

| Agent 状态 | `state` | 圆点 | 含义 |
|---|---|---|---|
| 空闲 | `idle` | `backlog` | 没有要做的事 |
| 排队中 | `queued` | `todo` | 尚未开始的运行 |
| 运行中 | `running` | `progress` | 正在工作 |
| 等待中 | `waiting` | `todo` | 等待输入、工具或另一个 Agent |
| 待批准 | `approval` | `review` | 行动前先征得人的许可 |
| 已结束 | `done` | `done` | 运行已结束；还没有人批准这项工作 |
| 失败 | `failed` | `blocked` | 运行因错误而停止 |
| 已取消 | `cancelled` | `backlog` | 有人或某条规则在运行结束前将其停止；不算错误 |
| 离线 | `offline` | `backlog` | 无法连接 |

- 一次运行只会显示“排队中”“运行中”“等待中”“待批准”“已结束”“失败”或“已取消”；“空闲”和“离线”只用于 Agent，从不用于运行。结束的运行是“已结束”，绝不是“已完成”：它的任务会进入“审核中”，只有管理员才能设为“已完成”。

## 文字排版 <!-- en: 601c384c -->

- Plus Jakarta Sans 只用于 H1 和 H2，字重 500–700。Inter 用于其他所有文字，字重 400–600。IBM Plex Mono 用于技术性文字：任务 ID、代码、时间戳、计数，以及内容块上方的小号大写标签。
- H1 为 48px（手机上 32px），字距 -2%。在产品界面中，页面标题是 `<h1>`，但使用 H2 的字号：`font-size: var(--os-size-h2)`。H2 为 30px（手机上 24px）。正文为 14–16px，行高 1.5。
- 数字使用 Inter 并设置 `font-variant-numeric: tabular-nums`，上面所说的等宽文字除外。
- 三种字体都必须加载越南语字符集。表格中不使用细字重。

## 布局 <!-- en: b9be7b98 -->

- 间距遵循 8px 网格，紧凑处用 4px。使用 `--os-space-*` Token。
- 触摸屏上的触控区域至少 44px。使用鼠标时，控件高 36px。
- 布局从 360px 宽起都能正常显示，页面不会横向滚动。较宽的表格和看板在自己的容器内滚动。
- 页面列数：手机 4 列，640px 起 8 列，1024px 起 12 列，1920px 起 16 列。
- 每个屏幕区域一个主按钮。
- KPI 在没有颜色时也必须能看懂。先显示数字，再显示变化。

页面是一个居中的单列。模板使用以下数值：

```css
.page {
  box-sizing: border-box;
  width: min(100%, 1184px); /* dashboards, boards and lists; 992px for forms, 800px for a chat */
  margin: 0 auto;
  padding: var(--os-space-8);
}

@media (max-width: 640px) {
  .page { padding: var(--os-space-6) var(--os-space-4); }
}
```

## 层次与深度 <!-- en: a957060d -->

深度来自 `bg` → `surface` → `surface-raised` 的层级和 1px 边框。不用投影，不用强烈的发光，不用毛玻璃模糊。

## 形状 <!-- en: abd95c94 -->

- 圆角为 8px，小标签等小部件为 4px。按钮为 8px，不做成胶囊形。只有圆点和头像是圆形。
- 边框为 1px。
- 图标使用 Lucide，线宽 1.5–2px，来自 `lucide-react`。不用 emoji 作图标，Telegram 消息除外。
- 照片色调中性、干净、低饱和度。

图标：每个含义对应一个名称。这些是 `lucide-react` 中的名称。如果这里没有某个含义，任何 Lucide 图标都可以。只有 Lucide 没有时才使用 Radix 图标。

| 含义 | 图标 |
|---|---|
| 创建、添加 | `Plus` |
| 编辑、书写 | `Pen` |
| 运行、开始 | `Play` |
| 搜索 | `Search` |
| 关闭、忽略 | `X` |
| 继续、前往 | `ArrowRight` |
| 已完成的步骤、已选中 | `Check` |
| 进行中的步骤 | `CircleDashed` |
| 成功、已批准 | `CircleCheck` |
| 已拒绝、被拒 | `CircleX` |
| 警告、错误、失败 | `TriangleAlert` |
| 需要权限、已锁定 | `Lock` |
| 触发器、自动化 | `Zap` |
| 通知 | `Bell` |
| 时间、已过期 | `Clock` |
| 文件、成果 | `FileText` |
| 云电脑 | `Cloud` |
| 收件箱、这里还没有内容 | `Inbox` |
| 首页 | `House` |
| 任务 | `ListChecks` |
| 团队、人员 | `Users` |

Agent 角色是 Agent 卡片上的多边形，始终与角色的文字一起出现。边数从不随状态改变。

| Agent 角色 | `agentRole` | 边数 | 含义 |
|---|---|---|---|
| 原子 | `atomic` | 3 | 执行一个动作 |
| 任务 | `task` | 4 | 完成一项任务 |
| 专家 | `specialist` | 5 | 专注于一个领域 |
| 工作流 | `workflow` | 6 | 运行一系列固定步骤 |
| 编排者 | `orchestrator` | 8 | 把工作分配给其他 Agent |

Logo：

- 使用 `<Logo />`。`font-size` 设置大小，`color` 设置标志和文字的颜色。
- 字标四周的留白至少等于数字“8”的高度。
- 保持比例和高对比度：深色背景上用浅色，或浅色背景上用深色。
- 不弯曲字母，不用渐变，不发光，不加彩色描边。不要重画，也不要用其他字体或圆点拼出替代品。

像素图案是静态图形，用于封面、幻灯片或章节分隔。每种图案都有一个含义，因此应根据页面要表达的内容来选择，而不是根据外观：

| 图案 | `name` | 代表 | 用于 |
|---|---|---|---|
| 矩阵 | `matrix` | 结构 | 有序的数据和系统 |
| 力场 | `field` | 智能 | AI、知识、信号 |
| 抖动 | `dither` | 计算 | 处理和自动化 |
| 轨道 | `orbital` | 编排 | 一个 Agent 指挥其他 Agent |
| 放射 | `radial` | 分发 | 一个来源通向多个渠道 |
| 集群 | `cluster` | 协作 | 人和 Agent 像一个团队一样工作 |

- 使用 `<Pattern name="matrix" />`。`width` 设置大小（不设置时为 320px），`color` 设置颜色：白色，或在浅色背景上用黑色。
- 粒子和图案二选一，绝不在同一个屏幕上同时使用。首屏、加载状态和空状态可以使用粒子，不用图案。封面、幻灯片和章节分隔可以使用其中任意一种。
- 每个屏幕最多一个图案，放在文字旁边，绝不放在文字后面。它不会动，也不是 Logo、图标或状态。

## 动效与微交互 <!-- en: 38533608 -->

- 动效用来解释状态的变化，从不用作装饰。产品界面使用 CSS 过渡，配合 `--os-duration-*` 和 `--os-ease`。写明具体属性；绝不使用 `transition: all`。
- `fast` 用于悬停和按下，`base` 用于菜单和轻提示，`slow` 用于对话框和面板。
- 所有动效都必须遵循 `prefers-reduced-motion`。时长 Token 会自动变为 0ms；用脚本编写的动效必须自行处理。
- 粒子是系统的信号。首屏、加载状态或空状态可以使用，每个屏幕一个 canvas；空状态不要求有粒子或图标。过渡时长为 600–1600ms，使用 ease-in-out；减少动态效果时，粒子只显示一帧静止画面。绝不放在密集数据后面，也绝不代替产品图片或真实数据。
- 在 `Workflow` 图中，圆点沿连接线流向状态为运行中的 Agent。只显示 Agent 真正所处的状态。
- 营销页面可以用 `<Reveal>` 让内容块在滚动时出现。没有其他滚动效果，不固定元素，不做视差。

使用 `<ParticleCanvas mode="wave" />`；更换 `mode` 时形状会渐变过去。

| `mode` | 用于 |
|---|---|
| `wave` | 首屏，默认模式 |
| `attract` | 接收：正在进入的任务或数据 |
| `disperse` | 增长和扩展 |
| `orbit` | 持续处理 |
| `sphere` | Fabric Core，以及等待 Agent 时 |

## 语气与内容策略 <!-- en: d0915dab -->

- 一个屏幕和一条机器人消息只用一种语言：项目自身文案的语言。create-next-app 等脚手架写入的 `lang="en"`，以及从示例复制的文字，不算项目的文案。如果还没有文案，或文案混用了多种语言，请询问应使用哪种语言。如果无法询问，没有文案时使用英文，混用时使用说明文字和错误信息所用的语言。在支持多种语言的项目中，每个语言版本只用一种语言。
- 组件库自带一些英文文字。当项目使用其他语言时，翻译所有给人阅读的文字，也包括本文提到的标签：状态、Agent 状态、Agent 角色、优先级、按钮、“示例数据”。只有名称和技术术语保留英文：88OS、“Intelligence in Motion”、Agent、MCP、P0–P3。“已结束”（运行结束）和“已完成”（任务获得批准）必须是两个不同的词。
- 通过 `labels`、`…Label` 属性、`unit` 传入译文，或把译文作为 `StatusBadge`、`PriorityTag` 和 `AgentStatus` 的子元素。在 `<html>` 上设置 `lang`。
- 品牌口号是“Intelligence in Motion”。不要另写口号。
- 按钮以动词开头；有大小写之分的语言只大写句首字母：“创建任务”、“查看详情”。
- 简短而具体。错误信息要说明发生了什么，以及下一步该怎么做：“无法保存任务。请检查网络连接后重试。”
- 示例数字要标注“示例数据”。绝不把编造的数字当作真实数据展示。
- 按文案的语言区域用 `Intl` 格式化日期、时间和金额（英文用 `en-GB`）；绝不手工拼接各部分。
- 英文中日期写作 `22 Dec`，不是今年时带上年份。时间使用 24 小时制。读者可能处于不同时区时，要写明时区。
- 金额总是带上来自数据的货币：绝不自行假定或换算。在表格中，这一列按数字列处理。
- 大于零但小于该货币最小单位的金额写作 `< US$0.01`（`en-GB` 的写法），而不是 `US$0.00`。未知的值写“n/a”，绝不写 0。

任务流程：成员完成 → 审核中 → 管理员批准 → 已完成。被拒绝的任务会附上理由，回到“进行中”。成员绝不能直接设为“已完成”。

Telegram 机器人消息：

- Emoji + 标签 + 任务 ID + 一个主要操作。其他操作都是次要的。
- 状态：⚫ 待规划、⚪ 待办、🔵 进行中、🟣 审核中、🟢 已完成、🔴 受阻。优先级：🔺 P0、🔸 P1；P2 和 P3 只用文字。
- 发送时使用 `parse_mode: HTML`，并对每个动态值中的 `<`、`>` 和 `&` 进行转义。

```
🔵 <b>In Progress</b> · <code>TASK-031</code>
MCP Sync Server
🔺 P0 Critical · @member · Due today
```

Telegram Mini App：把 Telegram 的顶部和底部栏设为 `bg`，为安全区域留出空间，并在服务器上验证 `initData`。绝不根据 `initDataUnsafe` 授予访问权限。

## 组件 <!-- en: dd27d708 -->

- 先使用 `@88os/core` 的组件，再考虑自己做；组件库已有的内容，不要再引入另一个组件库。绝不复制出来改动组件；主题通过它的 `--os-*` 变量来改变它。
- `<Button variant="primary">` 是主要操作；不带 `variant` 的按钮是次要按钮。
- 用自己的 CSS 和 Token 排版。组件库不提供布局辅助。
- `Tabs`、`Dialog` 和 `CommandPalette` 自带键盘操作，轻提示会自动消失。
- 任务卡片显示 ID、标题、负责人、优先级、截止日期和状态。看板为每个使用中的状态设一列，包括“受阻”。在看板上，列标题已经显示状态，因此卡片不再显示。只列出某个人自己任务的列表不显示负责人。
- 审批卡片说明将要发生什么、谁提出请求、需要什么权限以及何时到期。这四项都来自服务器，绝不来自 Agent 在浏览器中写的文字。“批准”和“拒绝”会发送屏幕上显示的修订号，服务器会拒绝旧的修订号、已过期的请求和无权决定的人。
- Agent 准备的内容放在卡片里、按钮上方，完整显示：要发送的文字、要修改的数值的表格，或一个列出文件的 `ArtifactList`。按屏幕上的修订号从服务器加载。以文字形式显示，绝不以 HTML 形式显示，并保留换行（`white-space: pre-wrap`）。它是对四项事实的补充，绝不代替其中任何一项。加载完成之前不传 `onApprove` 和 `onReject`。
- 拒绝必须填写理由。点击后两个按钮都会锁定，直到服务器响应；如有错误，则显示错误并解除锁定。在列表中，只有选中的卡片有主按钮。
- 在列表中，失败的运行只显示状态。该次运行自己的页面要说明停止的原因、已完成的部分和剩余的部分，然后提供“重试”。按钮会发送该次运行的 ID，并锁定到服务器响应为止；如有错误，则显示错误并解除锁定。服务器对一次运行只重新启动一次，检查真正完成了哪些部分，并且只做剩余部分。
- 进度条和使用率条只显示真实数字。数值未知时传 `null`：空条会被读作 0。
- 设计每一种状态：默认、悬停、聚焦、禁用、加载中、空和错误。键盘焦点始终可见。
- 带筛选的列表除数据行外还有四种状态。加载中：`Skeleton`。错误：带 `role="alert"` 和“重试”的 `EmptyState`。暂无数据：带有创建第一项操作的 `EmptyState`。没有匹配：`Table` 的 `empty` 内容说明这一点，筛选器保留在屏幕上，并提供一个清除筛选的操作。
- 可交互元素使用 `cursor: pointer`；禁用的元素使用 `not-allowed`。
- 把项目原有的 CSS 放进一个 layer 中加载，否则它会覆盖组件：`@import "legacy.css" layer(base)`。

无障碍。目标是 WCAG 2.2 AA；这份清单列出需要测试的内容，并不表示某个页面已经达标：

- 所有功能只用键盘就能操作，顺序合理，固定栏或对话框绝不遮住获得焦点的元素。
- 每个控件都有名称：可见的标签，或图标按钮上的 `aria-label`。错误信息是字段旁边的文字，用 `aria-describedby` 关联。
- 文字可以放大到 200%，页面可以缩放到 400%，内容不会丢失。此时视口宽 320px，比设计时的 360px 更窄。
- 能拖动的内容，也能用按钮或菜单移动。
- 不移动焦点的变化要播报出来：`role="status"`，错误则用 `role="alert"`。
- 登录允许粘贴和使用密码管理器。

## 该做与不该做 <!-- en: 40ebc747 -->

| 该做 | 不该做 |
|---|---|
| `color: var(--os-muted)` | 十六进制色值、颜色名称和其他调色板 |
| 用圆点加标签表示状态 | 只有彩色圆点，或整张卡片上色 |
| 平面和 1px 边框 | 渐变、发光、模糊和投影 |
| 4px 和 8px 圆角 | 胶囊形按钮、16px 圆角的卡片 |
| 留白和一个明确的操作 | 多个主按钮并排 |
| 首屏或空状态中的粒子 | 表格或看板后面的粒子 |

`theme-color` 和 Telegram 的颜色函数（如 `setHeaderColor`）需要十六进制色值，不接受 `var()`。在 meta 标签中写 `bg` 的十六进制值；在脚本中用 `getComputedStyle` 读取。

如果确实需要例外（例如合作伙伴 Logo 的颜色），请先询问。
