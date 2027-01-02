<!-- en: 01704851 -->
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

- 每个颜色、圆角、阴影、字体和时长都是变量；
- 可以用键盘操作，并且焦点可见；
- 用文字说明状态；
- 具有加载、空和错误状态；
- 在 320px 宽度和两种主题下都能正常显示。

Agent 在这样做之前应当先询问：[Agent 指令](/docs/ai/agent-instructions)中有这项要求。

## 为粒子绘制形状

`ParticleCanvas` 可以接受一个函数来代替形状名称。每个圆点都会调用它，由它说明该圆点此刻的位置：

```tsx components/ripple.tsx
'use client'

import { ParticleCanvas } from '@88os/core'

const COLUMNS = 60

function ripple(index: number, count: number, time: number) {
  const x = ((index % COLUMNS) / (COLUMNS - 1)) * 2 - 1
  const z = (Math.floor(index / COLUMNS) / (count / COLUMNS)) * 2 - 1
  return { x, y: z * 0.4 + Math.sin(Math.hypot(x, z) * 8 - time * 2) * 0.1, z }
}

export function Ripple({ paused }: { paused: boolean }) {
  return <ParticleCanvas shape={ripple} count={1800} paused={paused} />
}
```

- `x` 从左侧的 -1 到右侧的 1，`y` 从顶部的 -1 到底部的 1，`z` 从远处的 -1 到近处的 1。`time` 以秒为单位。
- 像这里一样把圆点排成均匀的行。随机放置时它们会聚成一团。
- 把函数放在组件之外，使它始终是同一个函数。
- 颜色、指针和减少动效都已处理好。设置 `paused` 的按钮由你提供。

## 贡献回来

多个产品都需要的东西应该放进包里。[CONTRIBUTING.md 文件](https://github.com/BBOSdotAI/branding/blob/main/CONTRIBUTING.md)说明如何提议，[packages/README.md](https://github.com/BBOSdotAI/branding/blob/main/packages/README.md) 列出组件所需的文件。
