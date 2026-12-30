<!-- en: c9cb9c95 -->
命令行工具带有一个 [Model Context Protocol](https://modelcontextprotocol.io) 服务器。有了它，Agent 可以在工作时查询组件，而不是猜测。

## 添加

大多数工具在 MCP 设置中接受以下内容：

```json
{
  "mcpServers": {
    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }
  }
}
```

设置的位置因工具而异。Claude Code 读取项目根目录下的 `.mcp.json`，也可以通过命令添加：

```sh
claude mcp add 88os --scope project -- npx -y @88os/cli mcp
```

它通过 stdio 运行，需要 Node 22.18 或更高版本。在已安装 `@88os/cli` 的项目中，`npx` 会启动该版本。

## 工具

| 工具 | 输入 | 输出 |
|---|---|---|
| `list` | 无 | 组件、页面和设计文本的章节 |
| `get_docs` | `name` | 其中一项，Markdown 形式 |
| `get_template` | `name` | 一个页面的两个文件 |
| `check_source` | `filename`, `content` | 一个文件内容中的品牌错误 |

服务器还会告诉 Agent 使用它们的顺序：先列出，再阅读概览和规则，阅读每个组件，并在报告完成之前检查每个文件。

## 它能访问什么

四个工具都只读取随包提供的内容。没有任何工具读写你电脑上的文件：`check_source` 从 Agent 那里得到文本。服务器不向任何地方发送内容。只有 `npx` 会使用网络来下载包。
