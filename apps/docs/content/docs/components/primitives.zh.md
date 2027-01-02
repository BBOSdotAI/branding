<!-- en: 7390909d -->
[基础组件](/library/primitive)是基本的控件和容器：按钮、字段、表格、对话框以及它们周围的部件。它们与 Agent 和任务无关，所以适用于任何产品。

资源库中的每个页面介绍一项的 props、规则和无障碍说明。它们的共同点写在这里。

## 原生优先

基础组件接受它所绘制的元素的全部 props。`Button` 接受 `<button>` 能接受的内容，`Input` 接受 `<input>` 能接受的内容，包括 `ref`。props 一节只列出包额外添加的部分。

```tsx
<Button type="submit" form="invoice" disabled={!ready}>Send invoice</Button>
```

## 字段

字段把标签、帮助文字和错误信息放在一起，并为屏幕阅读器建立关联：

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the code here." error={error} />
```

- `label` 始终可见。占位文字不是标签。
- `className`、`style` 和 `hidden` 作用于控件外层的元素。`ref` 和其他 props 作用于控件本身。
- 包中没有的控件，用 [Field](/library/primitive/field) 包裹。

## 链接与按钮

按钮在当前页面上执行操作。链接通往别处。`ButtonLink` 是外观像按钮的链接，通过 `render` 接收路由库的链接：

```tsx
<ButtonLink render={<Link href="/tasks" />}>View tasks</ButtonLink>
```

## 服务器组件

每一项都可以在 Server Component 中绘制。需要浏览器的部分会自行声明。以函数作为 prop（例如 `onClick`）时，需要你自己的 Client Component。

## 文字

组件自带的少量文字是英文。它的页面写明了用哪个 prop 替换：`labels`、以 `Label` 结尾的 prop，或 children。
