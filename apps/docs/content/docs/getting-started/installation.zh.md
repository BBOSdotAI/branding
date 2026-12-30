<!-- en: e08bbda9 -->
## 需要什么

- React 19 或更高版本。
- 能处理包内 CSS 导入的打包工具，例如 Next.js 或 Vite。
- Node 22.18 或更高版本，仅命令行工具 `@88os/cli` 需要。

## 安装包

```sh
npm install @88os/core
```

## 加载样式和字体

在应用的根部导入一次样式，并加载三种字体。在 Next.js 中就是根布局：

<!-- include: layout -->

`styles.css` 是必需的。`base.css` 是可选的：它设置页面的背景、文字和焦点轮廓。

用 `create-next-app` 创建的项目带有 `globals.css`，其中有自己的颜色和字体。它们优先于 `base.css`，所以请删除。如果使用 Tailwind，文件中只保留这一行：

```css app/globals.css
@import "tailwindcss";
```

## 不使用 Next.js 时

在应用启动的地方导入同样的两个文件：

```tsx src/main.tsx
import '@88os/core/base.css'
import '@88os/core/styles.css'
import { Button } from '@88os/core'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(<Button variant="primary">Create task</Button>)
```

然后在页面的 `<head>` 中加载字体：

```html index.html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400..600&family=Plus+Jakarta+Sans:wght@500..700&display=swap">
```

## 检查是否生效

在页面上放一个按钮：

```tsx app/page.tsx
import { Button } from '@88os/core'

export default function Page() {
  return <Button variant="primary">Create task</Button>
}
```

你会看到深色页面上的一个白色按钮。如果按钮看起来像普通文字，说明 `styles.css` 没有加载。如果字体像系统自带的字体，说明字体没有加载。

下一步：[构建第一个页面](/docs/getting-started/quick-start)。
