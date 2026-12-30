<!-- en: 42aa40a0 -->
本页在一个[已安装该包](/docs/getting-started/installation)的 Next.js 项目中构建两个页面：一个由组件搭建，一个通过复制得到。

## 用组件搭建页面

页面上有两个 Agent，以及一个等待人处理的请求：

```tsx app/page.tsx
import { AgentCard, PageHeader } from '@88os/core'
import { PublishApproval } from './publish-approval'
import './page.css'

export default function AgentsPage() {
  return (
    <main className="page">
      <PageHeader title="Agents" note="Example data" />
      <div className="agents">
        <AgentCard titleAs="h2" name="Research Agent" agentRole="specialist" state="running" />
        <AgentCard titleAs="h2" name="Publish Agent" agentRole="task" state="approval" />
      </div>
      <PublishApproval />
    </main>
  )
}
```

包中没有布局工具，所以布局是你自己的 CSS，配合变量使用：

```css app/page.css
.page {
  display: grid;
  gap: var(--os-space-6);
  box-sizing: border-box;
  width: min(100%, 1184px);
  margin: 0 auto;
  padding: var(--os-space-6) var(--os-space-4);
}

.agents {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: var(--os-space-4);
}
```

## 做出决定

`ApprovalCard` 接收两个函数，分别对应两种决定。它们需要 state，所以卡片放在 Client Component 中：

```tsx app/publish-approval.tsx
'use client'

import { ApprovalCard } from '@88os/core'
import { useState } from 'react'

export function PublishApproval() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [reason, setReason] = useState<string>()
  return (
    <ApprovalCard
      requestId="r12"
      revision={1}
      titleAs="h2"
      action="Publish 12 posts to the company page"
      requestedBy="Publish Agent"
      permission="Post to Facebook"
      expires="24 Dec 17:00"
      status={status}
      reason={reason}
      onApprove={async () => setStatus('approved')}
      onReject={async (id, revision, text) => {
        setReason(text)
        setStatus('rejected')
      }}
    />
  )
}
```

启动项目并打开 `http://localhost:3000`：

```sh
npm run dev
```

批准这个请求，或填写理由后拒绝。在真实项目中，两个函数都会调用你的服务器，由服务器决定：[ApprovalCard](/library/component/approval-card) 的页面说明了它必须检查什么。

## 完整页面

资源库中有可以直接复制的[页面](/library/screen)，不必自己搭建。下面这个列出 Agent 的运行记录：

```sh
npx @88os/cli add run-history
```

它会把 `run-history.tsx` 和 `run-history.css` 写入 `components`；项目有 `src` 文件夹时，则写入 `src/components`。给它一个地址：

```tsx app/runs/page.tsx
export { default } from '@/components/run-history'
```

打开 `http://localhost:3000/runs`。这两个文件归你所有：请替换示例数据、文字和对服务器的调用。

## 检查

```sh
npx @88os/cli check
```

它会报告不是来自变量的颜色、字体、间距和圆角。它看不到布局和键盘操作，所以还要只用键盘、并在 320px 宽度下试用页面。

下一步：[设置项目](/docs/getting-started/project-setup)，让其他人和 Agent 以同样的方式工作。
