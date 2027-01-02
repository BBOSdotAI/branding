<!-- en: eea08730 -->
88OS 是供人和 AI Agent 共同工作的操作系统。本站是它的设计系统：所有 88OS 产品的构成部件，以及让它们保持一致的规则。

它写给两类读者。人阅读这些页面。Agent 通过命令行、MCP 或一个文件读取同样的内容。

## 这里有什么

| 部分 | 是什么 |
|---|---|
| [资源库](/library) | 每一项都可实时试用，附有代码、props 和规则 |
| `@88os/core` | React 组件、组件样式和 `--os-*` 变量，发布在 npm |
| `@88os/cli` | 文档、可复制的完整页面、品牌检查和 MCP 服务器，发布在 npm |
| [DESIGN.md 文件](/DESIGN.md) | 一个文件包含全部规则和组件，供 AI 使用 |

资源库回答“这一项做什么、怎么用？”。文档回答“整个系统如何运作？”。

## 哪些尚未确定

视觉基础是暂定的：颜色、字体、间距、圆角和动效仍可能改变。变量的名称以及组件使用变量的方式打算保持不变。请使用组件和变量来构建，这样视觉基础更新时无需修改代码。

两个包都处于 0.x 版本，因此次版本更新可能改变你正在使用的内容。具体变化见[更新日志](/changelog)。

## 从哪里开始

- 构建一个页面：先看[安装](/docs/getting-started/installation)，再看[快速开始](/docs/getting-started/quick-start)。
- 为团队和 Agent 准备项目：[项目设置](/docs/getting-started/project-setup)。
- 改变外观：[自定义主题](/docs/theming/custom-themes)。
- 把规则交给 AI：[Agent 指令](/docs/ai/agent-instructions)。
