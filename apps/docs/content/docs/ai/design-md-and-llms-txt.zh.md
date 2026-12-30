<!-- en: 79f9db7d -->
本站有两个专为 AI 准备的文件。两者都是纯文本，并且只有英文版。

## `DESIGN.md`

[DESIGN.md 文件](/DESIGN.md)把整个系统放在一个文件中：规则、变量及其数值、页面，以及每个组件的 props、示例和无障碍说明。当工具无法运行命令时使用它。

它很长。能使用[命令行](/docs/ai/cli)或 [MCP 服务器](/docs/ai/mcp)的 Agent 每次只读一节，需要的内容更少。

## `llms.txt`

[llms.txt 文件](/llms.txt)是索引：列出每个文档页面和资源库中的每一项，各附地址和一行说明。它遵循 [llmstxt.org](https://llmstxt.org) 的格式。当 AI 能打开网址并应自行查找时使用它。

## 始终最新

两个文件都在构建网站时写出，来源与页面相同。不要在项目中保留副本：它会过时。请链接到网址，或使用 `npx @88os/cli docs`，它的内容与你的版本一致。

## `DESIGN.md` 的开头

第一节告诉 Agent 如何工作：

<!-- include: design overview -->
