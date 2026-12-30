<!-- en: 3a5a7bde -->
这些包处于 0.x 版本。次版本更新（例如 0.3 到 0.4）可能改变你正在使用的内容。补丁版本则不会。

## 升级到新版本

1. 从你的版本开始阅读[更新日志](/changelog)。
2. 同时更新两个包。它们的版本始终相同：

```sh
npm install @88os/core@latest
npm install -D @88os/cli@latest
```

3. 运行 `npx @88os/cli check`。新版本可能比旧版本发现更多问题。
4. 在你使用的主题下查看页面。

你复制的页面不会改变。如果它用到了已改变的内容，项目的类型检查会提示。

## 从 0.3 升级

0.3.2 之后的版本增加了浅色主题，并按类型整理资源库。

- **主题。** `data-theme="light"` 现在会把页面变成浅色。如果你的项目已将该属性用于其他用途，并且没有设置任何 `--os-*` 颜色，请给你的属性改名。
- **错误。** 错误和破坏性操作使用 `--os-danger`。它在 `:root` 上跟随 `--os-priority-p0`。更改 `--os-priority-p0` 的页面局部现在也要设置 `--os-danger`。
- **以数据形式列出。** 在 `88os list --json` 中，`kind` 现在是 `primitive`、`component`、`motion`、`illustration` 或 `screen`，不再是 `component` 或 `template`。原来查找 template 的脚本，现在应查找 `"delivery": "copy"`。
- **页面。** 用新命令行复制的页面需要新的 `@88os/core`。

## 本站的地址

组件和模板的页面现在位于[资源库](/library)，文档也分了组。旧地址仍然有效，会跳转到新地址。
