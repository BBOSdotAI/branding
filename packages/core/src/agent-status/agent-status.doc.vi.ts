import type { Translation } from '../doc-types.ts'
import type { doc as english } from './agent-status.doc.ts'

export const doc = {
  description: 'Agent hoặc một lượt chạy của nó đang làm gì. Đây không phải trạng thái của công việc.',
  props: {
    state: 'Quyết định màu chấm và nhãn tiếng Anh. Chỉ running nhấp nháy.',
  },
  guidelines: {
    do: { real: 'Hiện đúng trạng thái thật của agent.' },
    dont: { completed: 'Một lần chạy xong là Done, không phải Completed: chỉ admin mới đóng được công việc.' },
  },
  a11y: {
    color: 'Chữ đã nói trạng thái, nên màu không phải tín hiệu duy nhất.',
    motion: 'Hiệu ứng nhấp nháy dừng khi người dùng yêu cầu giảm chuyển động.',
  },
  examples: {
    all: 'Trạng thái agent',
    translated: 'Bằng ngôn ngữ khác',
  },
  previews: {
    all: '<><AgentStatus state="idle">Rảnh</AgentStatus><AgentStatus state="running">Đang chạy</AgentStatus><AgentStatus state="approval">Cần duyệt</AgentStatus><AgentStatus state="failed">Lỗi</AgentStatus></>',
  },
} satisfies Translation<typeof english>
