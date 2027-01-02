<!-- en: 3cab2650 -->
以下步骤让项目始终符合系统，即使有新人或 Agent 参与也一样。

## 安装命令行工具

```sh
npm install -D @88os/cli
```

作为开发依赖安装后，`npx @88os/cli` 会运行项目中的版本。让它与 `@88os/core` 保持同一版本：两者一起发布。

## 告诉 Agent

```sh
npx @88os/cli init
```

它会在 `AGENTS.md` 中加入一节规则；如果只有 `CLAUDE.md`，则加入到该文件。它不修改其他文件；该节已存在时什么也不做。请提交这个文件。对于不读取该文件的工具，见 [Agent 指令](/docs/ai/agent-instructions)。

## 清理初始模板带来的内容

初始模板的颜色和字体会与变量冲突。在用 `create-next-app` 新建的项目中，`npx @88os/cli check` 会在 `app/globals.css` 和 `app/page.tsx` 中找到它们：请删除，或替换整个页面。

如果项目已有 CSS，请放进一个 layer 中加载，否则它会覆盖组件：

```css
@import "legacy.css" layer(base);
```

## 在 CI 中检查

在 `package.json` 中添加一个脚本，并在运行测试的地方运行它：

```json package.json
{
  "scripts": {
    "check:brand": "88os check"
  }
}
```

发现错误时，它以代码 1 退出。只有警告时视为通过。同一行上的 `os-allow: <reason>` 注释表示接受一处发现，例如合作伙伴 Logo 的颜色。

## 设置语言和主题

两者都写在 `<html>` 上：

```tsx
<html lang="vi" data-theme="light">
```

- `lang` 是文案的语言。组件自带的文字是英文：请通过 `labels`，或组件页面上写明的 prop，传入你自己的文字。
- `data-theme` 为 `light` 或 `dark`。不设置时主题为深色。[深色与浅色](/docs/theming/dark-and-light)说明了如何跟随读者的系统设置。
