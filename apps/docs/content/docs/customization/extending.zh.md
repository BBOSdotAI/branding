<!-- en: 11e43f2f -->
请围绕包中的组件构建你自己的组件。不要为了修改而复制组件：副本得不到修复、无障碍改进和新主题。

## 为含义而封装

当封装承载了产品的某个决定时，它才有价值。下面这个封装在一处把服务器的状态转换为系统的状态：

```tsx components/run-state.tsx
import { AgentStatus } from '@88os/core'

const STATES = {
  PENDING: 'queued',
  ACTIVE: 'running',
  NEEDS_REVIEW: 'approval',
  SUCCEEDED: 'done',
  ERROR: 'failed',
} as const

export function RunState({ state }: { state: keyof typeof STATES }) {
  return <AgentStatus state={STATES[state]} />
}
```

这样，服务器上新增的状态会成为类型错误，而不是某个页面上缺少的圆点。

## 为行为而封装

这个按钮知道所在的表单何时正在提交：

```tsx components/submit-button.tsx
'use client'

import { Button, type ButtonProps } from '@88os/core'
import { useFormStatus } from 'react-dom'

export function SubmitButton(props: ButtonProps) {
  const { pending } = useFormStatus()
  return <Button {...props} type="submit" variant="primary" loading={pending} />
}
```

接收组件的 props 并继续传递，这样封装就能做到按钮能做的一切。

## 构建新组件

如果没有合适的组件，就用变量来构建。满足以下条件时，它属于这个系统：

- 每个颜色、圆角、字体和时长都是变量；
- 可以用键盘操作，并且焦点可见；
- 用文字说明状态；
- 具有加载、空和错误状态；
- 在 320px 宽度和两种主题下都能正常显示。

Agent 在这样做之前应当先询问：[Agent 指令](/docs/ai/agent-instructions)中有这项要求。

## 贡献回来

多个产品都需要的东西应该放进包里。[CONTRIBUTING.md 文件](https://github.com/BBOSdotAI/branding/blob/main/CONTRIBUTING.md)说明如何提议，[packages/README.md](https://github.com/BBOSdotAI/branding/blob/main/packages/README.md) 列出组件所需的文件。
