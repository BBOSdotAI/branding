<!-- en: 79edc080 -->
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

0.3.2 之后的版本有新的外观、浅色主题，以及按类型整理的资源库。没有任何组件、prop 或变量被改名或移除：你的代码仍然可用，只是页面看起来不同。

- **字体。** 标题现在使用 Inter。请从布局中移除 Plus Jakarta Sans：`--font-jakarta` 不再被读取。如果标题要用其他字体，请设置 `--os-font-display`。
- **灰色块。** `--os-surface` 现在是卡片的底色，几乎与页面相同。你自己的灰色块请使用 `--os-tile`。
- **圆角。** 按钮、徽标和标签是胶囊形，来自 `--os-radius-full`。对话框使用 `--os-radius-lg`：设置了 `--os-radius` 的主题也要设置它。
- **阴影。** 卡片和弹出层用轻微的阴影代替边框。扁平主题可把 `--os-shadow-card` 和 `--os-shadow-overlay` 设为 `0 0 0 1px var(--os-border)`。
- **强调色。** 主按钮和已选中的内容使用 `--os-accent`，它在 `:root` 上跟随 `--os-text`。更改 `--os-text` 的页面局部也要设置 `--os-accent`。[自定义主题](/docs/theming/custom-themes#choose-an-accent)说明如何选择颜色。
- **粒子。** `mode` 的五个值与以前一样，颜色为强调色。`shape` 是新增的。
- **检查。** `88os check` 接受胶囊形和更大的圆角，并会对 Plus Jakarta Sans 发出警告。
- **主题。** `data-theme="light"` 现在会把页面变成浅色。如果你的项目已将该属性用于其他用途，并且没有设置任何 `--os-*` 颜色，请给你的属性改名。
- **错误。** 错误和破坏性操作使用 `--os-danger`。它在 `:root` 上跟随 `--os-priority-p0`。更改 `--os-priority-p0` 的页面局部现在也要设置 `--os-danger`。
- **以数据形式列出。** 在 `88os list --json` 中，`kind` 现在是 `primitive`、`component`、`motion`、`illustration` 或 `screen`，不再是 `component` 或 `template`。原来查找 template 的脚本，现在应查找 `"delivery": "copy"`。
- **页面。** 用新命令行复制的页面需要新的 `@88os/core`。以前复制的页面仍可与它一起使用，并会采用新的颜色和圆角。

## 本站的地址

组件和模板的页面现在位于[资源库](/library)，文档也分了组。旧地址仍然有效，会跳转到新地址。
