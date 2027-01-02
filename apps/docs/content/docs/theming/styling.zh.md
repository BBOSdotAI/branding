<!-- en: d8e0603e -->
大多数时候，你是在组件周围写样式：页面布局由你负责。要改变组件本身，优先使用 prop，其次是变量，最后才是 class。

## 布局

没有布局组件。请使用 CSS 和间距变量，资源库中的每个页面都是这样做的。页面宽度和网格见[间距](/docs/foundations/spacing)。

## 组件上的 class

每个组件都接受 `className` 和 `style`，它们作用于最外层元素：

```tsx
<Button className="send">Send</Button>
```

```css
.send {
  justify-self: end;
}
```

它总是优先，因为包的样式在 CSS layer 中，而你的不在。你永远不需要 `!important`。

用它设置组件的位置和宽度。颜色和圆角请使用变量，这样组件仍会跟随主题。不要选择组件内部的元素：它的 class 名称和元素在任何版本中都可能改变。

## Tailwind

各层的顺序与 Tailwind 4 相同，所以工具类优先于组件，而 reset 不会：

```tsx
<Card className="mt-6 max-w-md">…</Card>
```

Tailwind 的调色板不属于这个系统。颜色请写成 `text-(--os-muted)`，不要写成 `text-gray-500`：`88os check` 会报告后者。

## StyleX

使用 StyleX 的项目可以传入 `stylex.props` 的结果。当它的样式位于 `components` 之后的层，或不在任何层中时，它优先：

```tsx
<Button {...stylex.props(styles.send)}>Send</Button>
```

## 旧的 CSS

不在任何 layer 中的样式表会优先于组件，即使选择器弱到只是 `button`。请放进一个 layer 中加载：

```css
@import "legacy.css" layer(base);
```
