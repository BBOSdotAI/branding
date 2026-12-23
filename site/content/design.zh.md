## 概览 <!-- en: 6d30974b -->

88OS 是一套操作系统，用于由人和 AI Agent 共同完成的工作。它的风格智能、精确、沉静、有条理、可扩展：黑与白、细线条、充足的留白，以及作为品牌信号的点阵场。

每项界面工作的步骤：

1. 阅读 DESIGN.md。
2. 做整个页面时，从 `templates/` 中最接近的文件开始。做其中一部分时，复制 `components/` 中最接近的示例的 HTML。
3. 只使用本文件夹中的 Token、class 和组件。绝不自创颜色、圆角、字体或效果。缺少什么就提出来问。
4. 运行 `node 88os/check-brand.mjs`，修复所有错误后再报告完成。

| 文件 | 用途 |
|---|---|
| `@tokens.css` | 所有数值，以 `--os-*` 变量的形式提供。最先加载。 |
| `@88os.css` | 组件的 `os-*` class。在 `tokens.css` 之后加载。 |
| `@shadcn.css` | 把 shadcn/ui 对应到各个 Token，并添加 `bg-os-surface` 等 class。仅用于 Tailwind v4。 |
| `@particle-field.js` | `<canvas>` 上的点阵场。ES 模块，没有依赖。 |
| `@scroll-motion.js` | 用于营销页面的 GSAP 辅助函数。 |
| `@logo-mark.svg` | 白色的点阵球标志，用作图片。`@logo-mark-inverse.svg` 是黑色，用于浅色背景。 |
| `patterns/` | 六种像素图案，用 `os-pattern` 绘制。它们的含义在“形状”一节。 |
| `@check-brand.mjs` | 查找品牌错误。对整个项目运行。 |
| `@agents-snippet.md` | 粘贴到项目的 `AGENTS.md` 或 `CLAUDE.md` 中。 |

本文件夹是一份副本，名为 `88os/`，放在项目根目录（静态网站则放在对外提供的文件夹里）。不要修改其中的文件；应修改品牌套件，然后重新复制。

在使用 shadcn/ui 的项目中，一条命令即可安装本文件夹和 React 组件，并修改主 CSS 文件。项目需要有 `components.json`：如果没有，先运行 `npx shadcn@4.24.1 init`。然后运行以下两条命令中的一条：

```
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os.json --yes --overwrite       # main CSS file in app/ or src/
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os-src.json --yes --overwrite   # main CSS file in src/app/
```

两个参数都要保留：缺少它们时，命令可能什么都没改，却仍然以成功状态退出。它只覆盖套件自己的文件，以及 CSS 中关于字体和圆角的那几行。如果 `components.json` 设置了 Tailwind 的 `prefix`，运行这条命令时先把它清空，之后再恢复，否则 CLI 会改掉组件中 `os-*` class 的名称。更新时，先提交项目，删除 `88os/` 和 `components/88os/`，再运行同一条命令。`node 88os/check-brand.mjs` 会输出已安装的版本。

纯 HTML 的设置，放在 `<head>` 中，页面自己的 CSS 之前：

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap">
<link rel="stylesheet" href="88os/tokens.css">
<link rel="stylesheet" href="88os/88os.css">
```

使用 shadcn/ui 和 Tailwind v4 的 Next.js 的设置。安装命令会写入这段 CSS。请检查它是否存在；如果没有，带上两个参数再运行一次命令。只有手动复制文件夹时，才需要自己添加：

```css
/* globals.css, after the existing @import lines; use ../../88os/ when it is in src/app */
@import "../88os/tokens.css";
@import "../88os/88os.css";
@import "../88os/shadcn.css";

/* in its existing "@theme inline" block: replace the lines with these names */
--font-sans: var(--os-font-sans);
--font-mono: var(--os-font-mono);
--font-display: var(--os-font-display);
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 8px;
--radius-xl: 8px;
--radius-2xl: 8px;
--radius-3xl: 8px;
--radius-4xl: 8px;
```

命令不会改动根布局。请自己修改：

```tsx
// layout.tsx: the font variables and "dark" go on <html>, not on <body>
const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
<html className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
```

Vite：在 `index.html` 中，把 `class="dark"` 放在 `<html>` 上，并用上面的 Google Fonts `<link>` 加载字体。

## 颜色 <!-- en: 013d7ee6 -->

- 每个屏幕的 90–95% 是黑、白和灰。只有任务状态、Agent 状态和优先级使用彩色。没有强调色，也没有浅色主题。
- `bg` 是页面背景，`surface` 是卡片、弹出层或看板的列，`surface-raised` 是高亮的行或小标签。任务卡片使用 `bg` 加边框。
- `text` 是主要文字和主按钮。`muted` 是辅助文字。
- `border` 用于分隔区域。`border-strong` 是输入框和次要按钮的边框，因为它必须看得清。
- 文字的对比度至少为 4.5:1，圆点和控件边框至少为 3:1。
- 状态始终由彩色圆点加文字标签组成，绝不只用颜色。标签使用 `text` 或 `muted`；状态颜色不是文字颜色。

| 状态 | Token | `data-status` | 含义 |
|---|---|---|---|
| 待规划 | `status-backlog` | `backlog` | 尚未排期 |
| 待办 | `status-todo` | `todo` | 可以开始 |
| 进行中 | `status-progress` | `progress` | 正在处理 |
| 审核中 | `status-review` | `review` | 等待批准 |
| 已完成 | `status-done` | `done` | 已获批准 |
| 受阻 | `status-blocked` | `blocked` | 无法继续 |

| 优先级 | Token | `data-priority` | 含义 |
|---|---|---|---|
| P0 严重 | `priority-p0` | `p0` | 立即处理 |
| P1 高 | `priority-p1` | `p1` | 优先处理 |
| P2 普通 | `priority-p2` | `p2` | 按正常顺序 |
| P3 低 | `priority-p3` | `p3` | 可以等待 |

- 优先级不是状态：P0 表示影响程度，“受阻”表示工作无法继续，“已逾期”表示已超过截止日期。“已逾期”要作为单独的文字提示，放在日期旁边。
- 给优先级标签、细边框或图标上色。绝不把整张卡片填成红色。
- `priority-p0` 也是错误文字和破坏性操作的颜色。其他内容一律不上色，KPI 的变化也不例外。
- 图表使用白色和灰色。用标签、线型或深浅来区分各个数据系列。

Agent 状态表示 Agent 当前正在做什么。它不是任务状态，而且只有下面这七种。写成 `<span class="os-agent-state" data-state="running">Running</span>`，或者在工作流图中把 `data-state` 放在 `os-node` 上。圆点使用状态 Token；只有“运行中”会闪动。

| Agent 状态 | `data-state` | 圆点 | 含义 |
|---|---|---|---|
| 空闲 | `idle` | `backlog` | 没有要做的事 |
| 运行中 | `running` | `progress` | 正在工作 |
| 等待中 | `waiting` | `todo` | 等待输入、工具或另一个 Agent |
| 待批准 | `approval` | `review` | 行动前先征得人的许可 |
| 已结束 | `done` | `done` | 运行已结束；还没有人批准这项工作 |
| 失败 | `failed` | `blocked` | 运行因错误而停止 |
| 离线 | `offline` | `backlog` | 无法连接 |

- 结束的运行是“已结束”，绝不是“已完成”：它的任务会进入“审核中”，只有管理员才能设为“已完成”。

## 文字排版 <!-- en: 5358c049 -->

- Plus Jakarta Sans 只用于 H1 和 H2，字重 500–700。Inter 用于其他所有文字，字重 400–600。IBM Plex Mono 用于技术性文字：任务 ID、代码、时间戳、计数，以及内容块上方的小号大写标签（`os-eyebrow`）。
- H1 为 48px（手机上 32px），字距 -2%。在产品界面中，页面标题是 `<h1>`，但使用 H2 的字号：`font-size: var(--os-size-h2)`。H2 为 30px（手机上 24px）。正文为 14–16px，行高 1.5。
- 数字使用 Inter 并设置 `font-variant-numeric: tabular-nums`，上面所说的等宽文字除外。
- 三种字体都必须加载越南语字符集。表格中不使用细字重。

## 布局 <!-- en: d2cdfec4 -->

- 间距遵循 8px 网格，紧凑处用 4px。使用 `--os-space-*` Token。
- 触摸屏上的触控区域至少 44px。使用鼠标时，控件高 36px。
- 布局从 360px 宽起都能正常显示，页面不会横向滚动。较宽的表格和看板在自己的容器内滚动。
- 页面列数：手机 4 列，640px 起 8 列，1024px 起 12 列，1920px 起 16 列。`os-grid` 会自动换行，不需要这些列。
- 每个屏幕区域一个主按钮。
- KPI 在没有颜色时也必须能看懂。先显示数字，再显示变化。

## 层次与深度 <!-- en: a957060d -->

深度来自 `bg` → `surface` → `surface-raised` 的层级和 1px 边框。不用投影，不用强烈的发光，不用毛玻璃模糊。

## 形状 <!-- en: 199594e0 -->

- 圆角为 8px，小标签等小部件为 4px。按钮为 8px，不做成胶囊形。只有圆点和头像是圆形。在 Tailwind 中，`rounded-sm` 是 4px，更大的尺寸都是 8px。
- 边框为 1px。
- 图标使用 Lucide，线宽 1.5–2px：React 中用 `lucide-react`，HTML 中直接写入 SVG。不用 emoji 作图标，Telegram 消息除外。
- 照片色调中性、干净、低饱和度。

图标：每个含义对应一个名称。这些是 `lucide-react` 中的名称；在 HTML 中，直接写入同一个图标的 SVG。如果这里没有某个含义，任何 Lucide 图标都可以。只有 Lucide 没有时才使用 Radix 图标。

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

| Agent 角色 | `data-role` | 边数 | 含义 |
|---|---|---|---|
| 原子 | `atomic` | 3 | 执行一个动作 |
| 任务 | `task` | 4 | 完成一项任务 |
| 专家 | `specialist` | 5 | 专注于一个领域 |
| 工作流 | `workflow` | 6 | 运行一系列固定步骤 |
| 编排者 | `orchestrator` | 8 | 把工作分配给其他 Agent |

Logo：

- 使用 `<span class="os-logo">88OS</span>`。`font-size` 设置大小，`color` 设置标志和文字的颜色。示例在 `components/logo.html` 中。
- 字标四周的留白至少等于数字“8”的高度。
- 保持比例和高对比度：深色背景上用浅色，或浅色背景上用深色。
- 不弯曲字母，不用渐变，不发光，不加彩色描边。不要重画，也不要用其他字体或圆点拼出替代品。

像素图案是静态图形，用于封面、幻灯片或章节分隔。每种图案都有一个含义，因此应根据页面要表达的内容来选择，而不是根据外观：

| 图案 | `data-pattern` | 代表 | 用于 |
|---|---|---|---|
| 矩阵 | `matrix` | 结构 | 有序的数据和系统 |
| 力场 | `field` | 智能 | AI、知识、信号 |
| 抖动 | `dither` | 计算 | 处理和自动化 |
| 轨道 | `orbital` | 编排 | 一个 Agent 指挥其他 Agent |
| 放射 | `radial` | 分发 | 一个来源通向多个渠道 |
| 集群 | `cluster` | 协作 | 人和 Agent 像一个团队一样工作 |

- 使用 `<div class="os-pattern" data-pattern="matrix" aria-hidden="true"></div>`。`width` 设置大小（不设置时为 320px），`color` 设置颜色：白色，或在浅色背景上用黑色。
- 粒子和图案二选一，绝不在同一个屏幕上同时使用。首屏、加载状态和空状态使用粒子。封面、幻灯片和章节分隔可以使用其中任意一种。
- 每个屏幕最多一个图案，放在文字旁边，绝不放在文字后面。它不会动，也不是 Logo、图标或状态。

## 动效与微交互 <!-- en: a4c8ca44 -->

- 动效用来解释状态的变化，从不用作装饰。产品界面使用 CSS 过渡，配合 `--os-duration-*` 和 `--os-ease`。写明具体属性；绝不使用 `transition: all`。
- `fast` 用于悬停和按下，`base` 用于菜单和轻提示，`slow` 用于对话框和面板。
- 所有动效都必须遵循 `prefers-reduced-motion`。时长 Token 会自动变为 0ms；用脚本编写的动效必须自行处理。
- 粒子是系统的信号。用于首屏、加载状态或空状态，每个屏幕一个 canvas。过渡时长为 600–1600ms，使用 ease-in-out；减少动态效果时，粒子只显示一帧静止画面。绝不放在密集数据后面，也绝不代替产品图片或真实数据。
- 在工作流图中，连接线 `<path>` 上的 `data-state="running"` 会让圆点沿线移动。只用在正在运行的步骤上。
- GSAP 只用于营销页面：首屏的入场和滚动时显示。没有其他滚动效果，不固定元素，不做视差。

| `data-particle` | 用于 |
|---|---|
| `wave` | 首屏，默认模式 |
| `attract` | 接收：正在进入的任务或数据 |
| `disperse` | 增长和扩展 |
| `orbit` | 持续处理 |
| `sphere` | Fabric Core，以及等待 Agent 时 |

在这段代码运行之前，canvas 是空白的。把它放在 `<body>` 末尾，用 CSS 给 canvas 设置大小（直接放在 `os-hero` 或 `os-empty` 中时除外），之后如果再插入 canvas，要重新调用 `initParticleFields()`：

```html
<script type="module">
  import { initParticleFields } from './88os/particle-field.js'
  initParticleFields() // every <canvas data-particle>
</script>
```

在营销页面上，按照 `components/motion.html` 编写首屏，并添加下面的代码。没有 GSAP 时内容会直接显示，所以绝不要用 CSS 把它隐藏。`data-reveal` 组在滚动到可见区域之前是空白的，在整页截图中也是如此：

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js" integrity="sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f" crossorigin="anonymous"></script>
<script type="module">
  import { heroEntrance, revealOnScroll } from './88os/scroll-motion.js'
  if (window.gsap) {
    heroEntrance(gsap) // elements with data-enter
    revealOnScroll(gsap) // children of data-reveal
  }
</script>
```

模块、Logo 和图案需要服务器；它们无法从 `file://` 加载。要查看静态页面，运行 `npx serve@14.2.8 -l tcp://127.0.0.1:4888 .`。

React：使用 `components/88os/` 中的 `<ParticleCanvas mode="wave" />`；更换 `mode` 时粒子会平滑变形。对于普通的 `<canvas data-particle>`，在它的父元素上调用 `useEffect(() => initParticleFields(ref.current!), [])`。要使用 GSAP 辅助函数，先运行 `npm install gsap @gsap/react`，然后在客户端组件中调用。每个函数都会返回自己的清理函数：

```tsx
useGSAP(() => heroEntrance(gsap, ref.current!), { scope: ref })
useGSAP(() => revealOnScroll(gsap, ref.current!), { scope: ref })
```

不使用 React 时，保留粒子场对象，以便平滑地切换模式：`const field = createParticleField(canvas, { mode: 'attract' })`，然后调用 `field.setMode('orbit')`，在它离开页面时调用 `field.destroy()`。GSAP 是免费的，但其许可证禁止用于与 Webflow 竞争的无代码动画制作工具。

## 语气与内容策略 <!-- en: 92213f0b -->

- 一个屏幕和一条机器人消息只用一种语言：项目自身文案的语言。create-next-app 等脚手架写入的 `lang="en"`，以及从本套件复制的文字，不算项目的文案。如果还没有文案，或文案混用了多种语言，请询问应使用哪种语言。如果无法询问，没有文案时使用英文，混用时使用说明文字和错误信息所用的语言。在支持多种语言的项目中，每个语言版本只用一种语言。
- 本套件使用英文。当项目使用其他语言时，翻译所有给人阅读的文字，也包括本文提到的标签：状态、Agent 状态、Agent 角色、优先级、按钮、“示例数据”。只有名称和技术术语保留英文：88OS、“Intelligence in Motion”、Agent、MCP、P0–P3。绝不翻译 class 名称或 `data-*` 的值。“已结束”（运行结束）和“已完成”（任务获得批准）必须是两个不同的词。
- 在 React 中，通过 `labels`、`…Label` 属性、`unit` 或 `detail` 传入译文，或把译文作为 `StatusBadge` 和 `PriorityTag` 的子元素。在 `<html>` 上设置 `lang`。
- 品牌口号是“Intelligence in Motion”。不要另写口号。
- 按钮以动词开头；有大小写之分的语言只大写句首字母：“创建任务”、“查看详情”。
- 简短而具体。错误信息要说明发生了什么，以及下一步该怎么做：“无法保存任务。请检查网络连接后重试。”
- 示例数字要标注“示例数据”。绝不把编造的数字当作真实数据展示。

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

Telegram Mini App：从 `templates/telegram-mini-app.html` 开始，它会加载 `https://telegram.org/js/telegram-web-app.js`，把 Telegram 的顶部和底部栏设为 `bg`，并为安全区域留出空间。在服务器上验证 `initData`。绝不根据 `initDataUnsafe` 授予访问权限。

## 组件 <!-- en: e8d7a8ce -->

每个文件都包含若干示例。只复制 `<section data-example>` 里面的内容，不要复制 section 本身；它的 `data-use` 说明了何时使用。

| 文件 | 用于 |
|---|---|
| `@components/logo.html` | Logo、小号 Logo、仅标志、浅色背景上的 Logo |
| `@components/patterns.html` | 六种像素图案，以及带图案的章节标题 |
| `@components/motion.html` | 粒子首屏、滚动时显示 |
| `@components/buttons.html` | 操作：主要、默认、ghost、危险、图标、处理中 |
| `@components/forms.html` | 输入框、错误、下拉框、多行输入框、复选框、单选按钮 |
| `@components/badges.html` | 状态、优先级、逾期、中性标签 |
| `@components/cards.html` | 任务卡片、KPI 卡片、内容卡片 |
| `@components/data.html` | 表格、紧凑列表、看板、折线图 |
| `@components/overlays.html` | 对话框、轻提示、命令面板 |
| `@components/navigation.html` | 顶部栏、标签页、底部导航栏 |
| `@components/fabric.html` | Agent 节点和工作流图 |
| `@components/agents.html` | Agent 卡片、任务进度、失败的运行、审批卡片、云电脑卡片、成果文件行 |
| `@components/states.html` | 空状态、加载中、等待 Agent、Agent 状态和错误 |

模板是完整的页面。其中的链接（如 `#task-031`）、按钮和表单只是占位：请逐个接上真实功能，或将其删除。页面中如果有标注 `Connect` 的函数，把函数体换成对你的服务器的调用，其余部分保持不变：它已经会锁定按钮、显示错误，并保留用户输入的内容。遇到 401 或 500 时 `fetch` 不会抛出错误：请检查 `response.ok`。用 `AbortSignal.timeout()` 设置时间限制，因为页面会一直等待响应。

| 文件 | 尺寸 | 用于 |
|---|---|---|
| `@templates/landing-hero.html` | 自适应 | 营销页面：粒子首屏、工作流、三个要点 |
| `@templates/task-dashboard.html` | 自适应 | 概览：KPI、图表、表格 |
| `@templates/kanban-board.html` | 自适应 | 看板，带有创建对话框 |
| `@templates/login.html` | 自适应 | 登录：邮箱和密码、Google、密码错误 |
| `@templates/settings-form.html` | 自适应 | 长表单：分组、校验、保存栏、危险操作区 |
| `@templates/ai-chat.html` | 自适应 | 与 Agent 对话：回答中包含状态、文件、任务和进度 |
| `@templates/agent-approval.html` | 自适应 | 来自 Agent 的请求：当前选中的、等待中的、已处理的 |
| `@templates/telegram-mini-app.html` | 宽 360–430px | Telegram 内的任务列表 |
| `@templates/social-cover.html` | 1080 × 1350 | 社交媒体帖子图片 |
| `@templates/pitch-slide.html` | 1920 × 1080 | 一张带有 Agent 工作流图的幻灯片 |

- 纯 HTML：把文件复制到 `88os/` 文件夹旁边，并把所有 `../` 改为 `./88os/`。保留 `./`：缺少它，脚本的导入会失败。
- Next.js：保留结构和 `os-*` class，但按钮、输入框和对话框使用 shadcn/ui。把 `<style>` 中的规则移到全局 CSS：CSS Module 会改掉其中 `os-*` class 的名称。把 `<script>` 改写为 React 的状态和事件处理函数。布局已经加载了字体和 CSS；标题通过 `metadata` 导出，`theme-color` 和 `viewport-fit=cover` 通过 `viewport` 导出（`themeColor`、`viewportFit`）。在根布局中用 `<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />` 加载 Telegram 的脚本，否则它会晚于需要它的 effect 才到达。
- 替换示例数据，或保留“示例数据”标签。
- 图片和幻灯片按一半尺寸排版，再用 `zoom: 2` 放大一倍，因此 Token 保持不变，文字也清晰可读。其他尺寸同样处理。在页面由服务器提供时，按准确尺寸导出 PNG：`npx playwright@1.66.1 screenshot --channel=chrome --viewport-size=1080,1350 --wait-for-timeout=1500 http://127.0.0.1:4888/social-cover.html cover.png`。

React 组件，安装在 `components/88os/` 中。它们输出 `os-*` class，因此上面的所有规则都适用。绝不要修改它们；更新时会被替换。如果缺少该文件夹，运行“概览”一节中的安装命令，或使用 `components/*.html` 中的 HTML：

| 组件 | 用途 |
|---|---|
| `<BrandLogo />` | Logo；`markOnly` 只显示点阵球 |
| `<ParticleCanvas mode="wave" />` | `os-hero` 或 `os-empty` 中的粒子 |
| `<StatusBadge status="progress" />` | 状态；在看板的列标题中使用 `as="h2"` |
| `<PriorityTag priority="p1" />` | 优先级。写在它或 `StatusBadge` 里面的文字会代替英文标签 |
| `<KpiTile label="Open tasks" value={128} change="+8 vs last week" />` | KPI，放在 `os-grid` 中 |
| `<TaskCard taskId="TASK-031" priority="p0" owner="@member" due="Due today" status="progress"><Link href="/tasks/31">MCP Sync Server</Link></TaskCard>` | 任务卡片；链接就是标题。`priorityLabel` 和 `statusLabel` 代替英文标签 |
| `<AgentNode name="Research Agent" state="running" />` | 工作流图中的 Agent 或步骤；`detail` 会代替那行小字，因此要在其中保留状态：“失败 · 2 分钟前” |
| `<AgentCard name={<Link href="/agents/7">Research Agent</Link>} agentRole="specialist" state="running" />` | 列表中的 Agent，放在 `os-grid` 中；链接覆盖整张卡片。在工作流图中使用 `AgentNode` |
| `<TaskProgress title="Competitor report" done={3} total={5} />` | 真正完成的步骤 |
| `<ApprovalCard requestId="r12" revision={7} action="Publish 12 posts" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" onApprove={approve} onReject={reject}>{content}</ApprovalCard>` | 需要由人决定的请求。`content` 是 Agent 准备的内容；卡片会把它显示在按钮上方，并带有标题。`approve(requestId, revision)` 和 `reject(requestId, revision, reason)` 在服务器拒绝时返回要显示的文字，接受时不返回任何内容；然后刷新 `status`。遇到 403 或 409 时 `fetch` 不会抛出错误：请检查 `response.ok`。对于无权决定的人，两者都不要传。`status`、`decidedBy` 和 `reason` 显示决定的结果；在列表中，除选中的卡片外，每张卡片都设置 `primary={false}` |
| `<CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={null} />` | 一台机器的使用率，以百分比表示；`null` 显示“n/a” |
| `<ArtifactRow name="Market Intelligence.pdf" author="Research Agent" version="1.2" href="/artifacts/9" as={Link} />` | Agent 生成的文件，放在 `<ul className="os-list">` 中 |
| `<AppDock>` | 三到五个带有 `os-icon` 图标的链接 |

组件规则：

- React：按钮、输入框、对话框和标签页等基础部件使用 shadcn/ui。使用 `components/88os/` 中的组件，88OS 的其他部分使用 `os-*` class：首屏、内容卡片、紧凑列表、看板、折线图、顶部栏、工作流图、空状态和加载状态。两者都不要另做一套。`<Button variant="outline">` 是次要按钮（`os-btn`）。
- 纯 HTML：全部使用 `os-*` class。用 `os-row`、`os-stack` 和 `os-grid` 排版；其他布局 CSS 由你自己用 Token 编写。
- 标签页和命令面板仅提供布局：由项目实现它们的行为，包括方向键。约 5 秒后用 `hidePopover()` 隐藏轻提示。
- `os-flow` 放在 `os-fabric` 里面，由后者决定工作流图何时改为纵向排列。
- 任务卡片显示 ID、标题、负责人、优先级、截止日期和状态。看板为每个使用中的状态设一列，包括“受阻”。在看板上，列标题已经显示状态，因此卡片不再显示。只列出某个人自己任务的列表不显示负责人。
- 审批卡片说明将要发生什么、谁提出请求、需要什么权限以及何时到期。这四项都来自服务器，绝不来自 Agent 在浏览器中写的文字。“批准”和“拒绝”会发送屏幕上显示的修订号，服务器会拒绝旧的修订号、已过期的请求和无权决定的人。
- Agent 准备的内容放在卡片里、按钮上方，完整显示，并带有说明这一点的标题：要发送的文字、要修改的数值的表格，或用 `os-list` 列出的文件。按屏幕上的修订号从服务器加载。以文字形式显示，绝不以 HTML 形式显示，并保留换行（`white-space: pre-wrap`）。它是对四项事实的补充，绝不代替其中任何一项。加载完成之前不显示按钮；在 React 中，不传 `onApprove` 和 `onReject`。
- 拒绝必须填写理由。点击后两个按钮都会锁定，直到服务器响应；如有错误，则显示错误并解除锁定。在列表中，只有选中的卡片有主按钮。
- 失败的运行要说明停止的原因、已完成的部分和剩余的部分，然后提供“重试”。按钮会发送该次运行的 ID，并锁定到服务器响应为止；如有错误，则显示错误并解除锁定。服务器对一次运行只重新启动一次，检查真正完成了哪些部分，并且只做剩余部分。
- 进度条和使用率条只显示真实数字。数值未知时，去掉 `<meter>` 并写“n/a”：空条会被读作 0。
- 设计每一种状态：默认、悬停、聚焦、禁用、加载中、空和错误。键盘焦点始终可见。
- 可交互元素使用 `cursor: pointer`；禁用的元素使用 `not-allowed`。
- 把项目原有的 CSS 放进一个 layer 中加载，否则它会覆盖本套件：`@import "legacy.css" layer(base)`。

无障碍。目标是 WCAG 2.2 AA；这份清单列出需要测试的内容，并不表示某个页面已经达标：

- 所有功能只用键盘就能操作，顺序合理，固定栏或对话框绝不遮住获得焦点的元素。
- 每个控件都有名称：可见的标签，或图标按钮上的 `aria-label`。错误信息是字段旁边的文字，用 `aria-describedby` 关联。
- 文字可以放大到 200%，页面可以缩放到 400%，内容不会丢失。此时视口宽 320px，比设计时的 360px 更窄。
- 能拖动的内容，也能用按钮或菜单移动。
- 不移动焦点的变化要播报出来：`role="status"`，错误则用 `role="alert"`。
- 登录允许粘贴和使用密码管理器。

## 该做与不该做 <!-- en: 78fdffd0 -->

| 该做 | 不该做 |
|---|---|
| `color: var(--os-muted)` 或 `text-os-muted` | 十六进制色值、`text-white`、`bg-zinc-900`、`bg-blue-500` |
| 用圆点加标签表示状态 | 只有彩色圆点，或整张卡片上色 |
| 平面和 1px 边框 | 渐变、发光、`backdrop-blur`、`shadow-lg` |
| 4px 和 8px 圆角 | 胶囊形按钮、16px 圆角的卡片 |
| 留白和一个明确的操作 | 多个主按钮并排 |
| 首屏或空状态中的粒子 | 表格或看板后面的粒子 |

`theme-color` 和 Telegram 的颜色函数（如 `setHeaderColor`）需要十六进制色值，不接受 `var()`。在 meta 标签中写 `bg` 的十六进制值；在脚本中用 `getComputedStyle` 读取，做法见 `templates/telegram-mini-app.html`。

如果确实需要例外（例如合作伙伴 Logo 的颜色），请先询问，然后用 `os-allow: <reason>` 标记该行。
