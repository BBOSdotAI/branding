<!-- en: 44120e78 -->
没有人告诉它时，Agent 不会遵守品牌规范。有三种告诉它的方式，从最完整到最简单依次如下。

## 在项目中

```sh
npx @88os/cli init
```

它会在 `AGENTS.md` 中加入一节，大多数编程 Agent 会自动读取这个文件。项目只有 `CLAUDE.md` 时，则加入该文件。规则说明工作前要运行哪些命令、缺少东西时怎么办，以及报告完成之前要检查什么。

如果 Agent 还连接了 [MCP 服务器](/docs/ai/mcp)，它会用其中的工具得到相同的答案。

## 在没有命令行的工具中

把下面的内容粘贴到项目或对话的指令中：

<!-- include: agent-rules -->

无法打开网址的工具需要文件本身：用本页末尾的按钮，把 [DESIGN.md 文件](/DESIGN.md)复制到对话中。

## 在单次请求中

示例提示词。请按你的项目修改内容。

```text 仪表盘
阅读 https://branding.88os.ai/DESIGN.md，然后为本项目做一个仪表盘页面：4 个 KPI、一张折线图和一个任务表格。只使用 @88os/core 的组件和 --os-* 变量。报告完成之前，用键盘并在 320px 宽度下检查。
```

```text 改版页面
阅读 https://branding.88os.ai/DESIGN.md，然后把本页面改成 88OS 品牌风格。保留内容和功能。说明哪些地方无法用 @88os/core 的组件完成。
```

```text Telegram 消息
阅读 https://branding.88os.ai/DESIGN.md 中的 Voice & Content Strategy 一节，然后写一个函数，为状态发生变化的任务生成机器人消息：emoji、标签、任务 ID 和一个主要操作。对每个动态值做 HTML 转义。
```

## 检查结果

要求 Agent 给出 `npx @88os/cli check` 的输出，然后亲自查看页面。该检查看不出页面是否清楚、数据是否真实，也看不出能否用键盘操作。
