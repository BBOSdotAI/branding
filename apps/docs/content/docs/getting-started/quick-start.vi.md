<!-- en: 42aa40a0 -->
Trang này dựng hai màn hình trong một dự án Next.js [đã cài gói](/docs/getting-started/installation): một từ các thành phần, một từ bản chép.

## Một trang từ các thành phần

Trang có hai agent, và một yêu cầu đang chờ con người:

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

Gói không có công cụ dàn trang, nên bố cục là CSS của bạn với các biến:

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

## Một quyết định

`ApprovalCard` nhận hai hàm, mỗi hàm cho một quyết định. Chúng cần state, nên thẻ nằm trong một Client Component:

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

Chạy dự án và mở `http://localhost:3000`:

```sh
npm run dev
```

Hãy duyệt yêu cầu, hoặc từ chối kèm lý do. Trong dự án thật, cả hai hàm gọi máy chủ của bạn, và máy chủ mới là bên quyết định: trang của [ApprovalCard](/library/component/approval-card) cho biết nó phải kiểm tra những gì.

## Cả một màn hình

Thư viện có các [màn hình](/library/screen) để chép thay vì tự dựng. Màn hình này liệt kê các lần chạy của agent:

```sh
npx @88os/cli add run-history
```

Lệnh ghi `run-history.tsx` và `run-history.css` vào `components`, hoặc vào `src/components` khi dự án có thư mục `src`. Đặt cho nó một địa chỉ:

```tsx app/runs/page.tsx
export { default } from '@/components/run-history'
```

Mở `http://localhost:3000/runs`. Hai file đó là của bạn: hãy thay dữ liệu mẫu, câu chữ và phần gọi máy chủ.

## Kiểm tra

```sh
npx @88os/cli check
```

Lệnh báo màu, phông chữ, khoảng cách và góc bo không lấy từ biến. Nó không thấy được bố cục hay việc dùng bàn phím, nên hãy thử trang chỉ bằng bàn phím và ở bề rộng 320px.

Tiếp theo: [thiết lập dự án](/docs/getting-started/project-setup), để người khác và agent cũng làm theo cùng một cách.
