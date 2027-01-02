<!-- en: 01704851 -->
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

- mọi màu, góc bo, bóng, phông chữ và thời lượng là biến;
- dùng được bằng bàn phím, và focus nhìn thấy được;
- nói trạng thái bằng chữ;
- có trạng thái đang tải, trống và lỗi;
- vừa ở bề rộng 320px, và ở cả hai theme.

Agent nên hỏi trước khi làm việc này: [Chỉ dẫn cho agent](/docs/ai/agent-instructions) dặn nó như vậy.

## Vẽ một hình cho các hạt

`ParticleCanvas` nhận một hàm thay cho tên của hình. Hàm được gọi cho từng chấm, và cho biết chấm đó ở đâu vào lúc ấy:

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

- `x` đi từ -1 bên trái tới 1 bên phải, `y` từ -1 ở trên tới 1 ở dưới, và `z` từ -1, ở xa, tới 1, ở gần. `time` tính bằng giây.
- Xếp các chấm thành hàng đều, như ở đây. Đặt ngẫu nhiên thì chúng vón lại.
- Để hàm bên ngoài thành phần, để nó luôn là cùng một hàm.
- Màu, con trỏ và chế độ giảm chuyển động đã được lo sẵn. Nút đặt `paused` là việc của bạn.

## Đóng góp lại

Thứ mà nhiều sản phẩm cần thì thuộc về gói. [File CONTRIBUTING.md](https://github.com/BBOSdotAI/branding/blob/main/CONTRIBUTING.md) cho biết cách đề xuất, và [packages/README.md](https://github.com/BBOSdotAI/branding/blob/main/packages/README.md) liệt kê các file mà một thành phần cần có.
