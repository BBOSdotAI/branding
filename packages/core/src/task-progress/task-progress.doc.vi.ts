import type { Translation } from '../doc-types.ts'
import type { doc as english } from './task-progress.doc.ts'

export const doc = {
  description: 'Một lần chạy đã đi đến đâu, tính bằng các bước thật sự đã xong.',
  props: {
    title: 'Công việc. Nó cũng là tên của thanh.',
    done: 'Số bước đã xong lúc này.',
    total: 'Tổng số bước. Từ 0 trở xuống thì không có thanh.',
    unit: 'Chữ của bạn cho thứ đang đếm.',
    icon: 'Một svg có sẵn kích thước, đứng cạnh tiêu đề.',
    titleAs: 'Cấp của tiêu đề. Hình thức không đổi.',
  },
  guidelines: {
    do: { real: 'Chỉ tăng khi một bước đã xong.' },
    dont: { guess: 'Không dùng khi chưa biết tổng số: hiện AgentStatus running.' },
  },
  a11y: {
    bar: 'Thanh mang tên là tiêu đề và đọc được giá trị. Các con số đó cũng được viết phía trên.',
  },
  examples: {
    basic: 'Tiến độ công việc',
    unit: 'Với chữ của bạn',
  },
  previews: {
    basic: '<TaskProgress title="Báo cáo về đối thủ" unit="bước" done={3} total={5} />',
  },
} satisfies Translation<typeof english>
