<!-- en: 307f2a51 -->
本节为暂定内容：外观尚未最终确定。含义保持不变，图形可能改变。

图标来自 [Lucide 图标库](https://lucide.dev)，每个含义对应一个图标。从 `lucide-react` 导入，它需要与组件包一起安装：

```sh
npm install lucide-react
```

```tsx
import { Button } from '@88os/core'
import { Plus, X } from 'lucide-react'

<Button><Plus size={16} aria-hidden /> Create task</Button>
<Button iconOnly aria-label="Close"><X size={16} aria-hidden /></Button>
```

- 文字旁边的图标只是装饰：用 `aria-hidden` 对屏幕阅读器隐藏它。
- 只有图标的按钮需要名称：`iconOnly` 会让 `aria-label` 成为必填项。
- 在整个产品中，一个含义只用一个图标。

<!-- include: design icons -->
