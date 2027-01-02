<!-- en: c26ce7f8 -->
有深色和浅色两个主题。默认为深色。在视觉基础确定之前，两者都是暂定的。

## 选择主题

在 `<html>` 上设置 `data-theme`：

```tsx
<html lang="en" data-theme="light">
```

它会改变变量、浏览器原生控件和滚动条。

## 跟随读者的设置

包本身不会跟随系统，因为许多产品只有一种外观。如需跟随，请在页面绘制之前设置该属性。在 Next.js 中，把脚本放进根布局：

```tsx app/layout.tsx
const followSystem = "document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'"

// suppressHydrationWarning: the script sets data-theme before React starts.
<html lang="en" suppressHydrationWarning>
  <body>
    <script dangerouslySetInnerHTML={{ __html: followSystem }} />
    {children}
  </body>
</html>
```

如果还有切换开关，请保存用户的选择，并在同一段脚本中读取。

## 页面的一部分

页面的一部分可以使用另一个主题。它需要自己的背景和文字颜色，因为这两者是从页面继承的：

```tsx
<section data-theme="light" style={{ background: 'var(--os-bg)', color: 'var(--os-text)' }}>
```

所有在页面上方打开的内容，例如 `Dialog`、`Menu` 或 `Toaster`，都在 `<body>` 中打开，所以使用页面的主题。传入 `container` 可以让它在该部分内部打开。

## 两个主题都要检查

两个主题的对比度都经过测试：文字为 4.5:1，圆点和焦点轮廓为 3:1。你自己添加的颜色也需要同样的检查。在资源库中，每个预览都有主题切换。

要制作自己的主题，见[自定义主题](/docs/theming/custom-themes)。
