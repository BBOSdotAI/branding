<!-- en: 60f94b4d -->
凡是要写具体数值的地方，都使用变量：

```css
.note {
  padding: var(--os-space-4);
  border: var(--os-stroke) solid var(--os-border);
  border-radius: var(--os-radius);
  background: var(--os-surface);
  color: var(--os-muted);
}
```

这些变量随 `@88os/core/styles.css` 一起提供。不使用 React 的页面可以从 `@88os/core/tokens.css` 只加载变量。

媒体查询无法读取变量。在那里请直接写宽度数值：页面列数在 640px、1024px 和 1920px 处变化。
