<!-- en: dd862a80 -->
主题是一个设置 `--os-*` 变量的 CSS 文件。它不需要构建步骤，也不需要修改组件。

```css app/theme.css
:root {
  --os-radius: 8px;
  --os-radius-sm: 4px;
  --os-radius-lg: 12px;
  --os-size-body: 17px;
}
```

在根布局中导入一次。放在任何 layer 之外，或放在 `theme` 或 `base` 层中，它都优先于默认值。

## 选择强调色

系统是黑白的。`--os-accent` 是项目唯一可以加入的颜色。它用于主按钮、已选中或进行中的内容、键盘焦点、图表的线和粒子。状态、优先级和错误保留各自的颜色。

两个主题都要设置，并同时设置其上文字的颜色：

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-accent: #6aa5ff;
  --os-on-accent: #000000;
}

[data-theme="light"] {
  --os-accent: #0b57d0;
  --os-on-accent: #ffffff;
}
```

你不必手写这段代码。本站顶部的**主题**按钮提供四种颜色，都在两个主题中测试过。选择一种，整个网站都会使用它，资源库也一样。然后点击**复制主题**，把结果粘贴到你的文件中。

自己选的颜色与 `--os-on-accent` 的对比度需要达到 4.5:1；用作文字时，与页面的对比度也需要达到 4.5:1。

## 更改颜色

深色和浅色主题的颜色不同，所以两者都要设置：

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-surface: #101418;
}

[data-theme="light"] {
  --os-surface: #f1f4f7;
}
```

之后请检查对比度：文字与其表面为 4.5:1，圆点和焦点轮廓为 3:1。默认值符合这个要求，而改动一个颜色可能影响多个组合。

## 更改字体

先加载字体，再写上名称：

```css app/theme.css
:root {
  --os-font-sans: "Source Sans 3", system-ui, sans-serif;
}
```

标题会随之改变。如果标题要用自己的字体，请同时设置 `--os-font-display`。

## 页面局部的主题

可以在任意元素上设置变量，其内部会随之改变。需要注意五点：

- 对话框在 `<body>` 中打开，所以得不到这些变量。请用 `container` 传入该部分内某个元素的 ref。如果该元素或其上层带有 transform 或 z-index，对话框会被困在那里。
- 更改 `--os-font-sans` 的部分也要设置 `--os-font-display`，因为标题从 `:root` 读取它。
- 更改 `--os-text` 的部分也要设置 `--os-accent`，除非你已经选择了强调色。
- 更改 `--os-accent` 的部分也要设置 `--os-ring`，即键盘焦点的颜色：`color-mix(in srgb, var(--os-accent) 75%, transparent)`。
- 更改 `--os-priority-p0` 的部分也要设置 `--os-danger`。
- 该部分需要自己的 `background` 和 `color`。

## 主题不能去掉的东西

有些要求在任何主题中都成立。触摸屏上的控件高度至少为 `--os-touch`。用户要求减少动效时，过渡会停止。键盘焦点始终可见。状态总是写成文字，而不仅仅是颜色。

## 大幅改动之前

`88os check` 也会报告主题中的十六进制颜色，因为它无法区分主题和错误。在同一行写明原因，就会被接受：

```css
--os-surface: #101418; /* os-allow: colours of the customer */
```

如果是 88OS 的产品，偏离品牌之前请先询问。如果是你自己的产品，主题正是做这件事的地方。许可证不涵盖 88OS 的名称和 Logo。
