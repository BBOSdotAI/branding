<!-- en: 11e43f2f -->
Hãy dựng thành phần của bạn quanh thành phần của gói. Đừng chép một thành phần ra để sửa: bản chép không nhận bản vá, không nhận cải thiện về khả năng tiếp cận, cũng không nhận theme mới.

## Bọc để thêm ý nghĩa

Lớp bọc đáng làm khi nó giữ một quyết định của sản phẩm. Lớp bọc này đổi trạng thái của máy chủ sang trạng thái của hệ thống, ở một chỗ:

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

Khi đó một trạng thái mới trên máy chủ là lỗi kiểu, chứ không phải một dấu chấm bị thiếu ở trang nào đó.

## Bọc để thêm hành vi

Nút này biết khi nào biểu mẫu của nó đang được gửi:

```tsx components/submit-button.tsx
'use client'

import { Button, type ButtonProps } from '@88os/core'
import { useFormStatus } from 'react-dom'

export function SubmitButton(props: ButtonProps) {
  const { pending } = useFormStatus()
  return <Button {...props} type="submit" variant="primary" loading={pending} />
}
```

Nhận props của thành phần và truyền tiếp, để lớp bọc làm được những gì nút làm được.

## Dựng thành phần mới

Khi không có gì phù hợp, hãy dựng từ các biến. Nó thuộc về hệ thống khi:

- mọi màu, góc bo, phông chữ và thời lượng là biến;
- dùng được bằng bàn phím, và focus nhìn thấy được;
- nói trạng thái bằng chữ;
- có trạng thái đang tải, trống và lỗi;
- vừa ở bề rộng 320px, và ở cả hai theme.

Agent nên hỏi trước khi làm việc này: [Chỉ dẫn cho agent](/docs/ai/agent-instructions) dặn nó như vậy.

## Đóng góp lại

Thứ mà nhiều sản phẩm cần thì thuộc về gói. [File CONTRIBUTING.md](https://github.com/BBOSdotAI/branding/blob/main/CONTRIBUTING.md) cho biết cách đề xuất, và [packages/README.md](https://github.com/BBOSdotAI/branding/blob/main/packages/README.md) liệt kê các file mà một thành phần cần có.
