import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-node.doc.ts'

export const doc = {
  description: 'Một agent hoặc một bước dạng hộp: tên, dòng thứ hai và dấu chấm cho trạng thái.',
  props: {
    name: 'Agent hoặc bước.',
    state: 'Thêm dấu chấm và ghi trạng thái bằng chữ. Chỉ running nhấp nháy và có viền màu nhấn.',
    stateLabel: 'Từ của bạn cho trạng thái, khi dự án dùng ngôn ngữ riêng.',
    detail: 'Nằm ở dòng thứ hai, trước trạng thái, ví dụ "Telegram".',
    icon: 'Một svg có sẵn kích thước, thường 20px.',
  },
  guidelines: {
    do: { real: 'Hiện đúng trạng thái mà agent đang ở.' },
    dont: { task: 'Không dùng cho công việc (task): công việc có status, hiện bằng StatusBadge.' },
  },
  a11y: {
    color: 'Trạng thái luôn được ghi bằng chữ, nên màu không bao giờ là tín hiệu duy nhất.',
    icon: 'Đặt aria-hidden cho icon: tên đã nói đó là gì.',
  },
  examples: {
    states: 'Các trạng thái',
    step: 'Một bước không có trạng thái',
  },
  previews: {
    states: '<div><AgentNode name="Research Agent" stateLabel="Đang chạy" state="running" /> <AgentNode name="Review Agent" stateLabel="Xong" state="done" /></div>',
    step: '<AgentNode name="Kích hoạt" detail="Khách tiềm năng mới" />',
  },
} satisfies Translation<typeof english>
