<!-- en: 6da4291d -->
`@88os/cli` 解答关于系统的问题、复制页面并检查代码。人和 Agent 使用相同的命令。它需要 Node 22.18 或更高版本。

```sh
npm install -D @88os/cli
```

在已安装它的项目中，`npx @88os/cli` 会运行该版本，而在 `package.json` 的脚本中可以直接写 `88os`。没有项目时，`npx @88os/cli` 会下载最新版本。

## 查找

```sh
npx @88os/cli list
```

它按主题列出组件、页面和设计文本的各个章节。加上 `--json` 会以数据形式给出同样的内容，包括每一项的类型和状态，以及 `delivery`：`package` 表示需要导入，`copy` 表示由 `add` 复制。

## 阅读

```sh
npx @88os/cli docs ApprovalCard
npx @88os/cli docs dos-and-donts
```

以 Markdown 形式给出一个组件、页面或章节。大小写和连字符没有影响。

## 复制页面

```sh
npx @88os/cli add run-history
npx @88os/cli add login src/screens
npx @88os/cli add login --print
```

它会写入一个 `.tsx` 文件和一个 `.css` 文件，默认写入 `src/components`；没有 `src` 文件夹时写入 `components`。它绝不覆盖文件。`--print` 会显示两个文件，但不写入。

## 准备项目

```sh
npx @88os/cli init
```

它把规则加入 `AGENTS.md`；只有 `CLAUDE.md` 时则加入该文件：见 [Agent 指令](/docs/ai/agent-instructions)。

## 检查代码

```sh
npx @88os/cli check
npx @88os/cli check src/billing
```

它逐行读取指定路径或当前文件夹中的文件。它会找出不属于品牌的颜色、token 名称、字体、字号、间距、圆角、阴影、渐变和动效，以及缺少的样式导入。

- 有错误时退出代码为 1。只有警告时为 0。
- 同一行上的 `os-allow: <reason>` 注释表示接受一处发现。
- 它看不到布局、对比度、键盘操作和措辞。没有错误并不代表页面就是对的。

## 为 Agent 提供服务

```sh
npx @88os/cli mcp
```

它会启动 [MCP 服务器](/docs/ai/mcp)。你不需要手动运行：Agent 所用的工具会运行它。

每个命令加上 `--help` 都会说明自己。
