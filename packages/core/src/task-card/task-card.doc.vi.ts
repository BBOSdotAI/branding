import type { Translation } from '../doc-types.ts'
import type { doc as english } from './task-card.doc.ts'

export const doc = {
  description: 'Một công việc: ID, tiêu đề, người phụ trách, mức ưu tiên, hạn và trạng thái. Phần tử con là tiêu đề dạng liên kết, phủ lên cả thẻ.',
  props: {
    taskId: 'Mã người ta dùng khi nhắc đến công việc.',
    priority: 'Hiện bằng PriorityTag.',
    due: 'Hạn, hoặc ngày đã xong, viết thành chữ.',
    overdue: 'Trễ bao lâu, ví dụ "Trễ 2 ngày".',
    owner: 'Ai đang làm. Chỉ bỏ khi là danh sách việc của riêng một người.',
    status: 'Hiện bằng StatusBadge. Chỉ bỏ trên bảng kanban, nơi đầu cột đã nói.',
    priorityLabel: 'Chữ của bạn cho mức ưu tiên.',
    statusLabel: 'Chữ của bạn cho trạng thái.',
    titleAs: 'Cấp của tiêu đề. Hình thức không đổi.',
  },
  guidelines: {
    do: { link: 'Đưa một liên kết làm phần tử con, ví dụ <Link href="/tasks/31">. Nhấn vào đâu trên thẻ cũng mở nó. Component liên kết tự viết phải chuyển className xuống thẻ <a>.' },
    dont: { controls: 'Không đặt nút hay liên kết khác trong thẻ: liên kết tiêu đề nằm đè lên.' },
  },
  a11y: {
    link: 'Cả thẻ là một điểm dừng khi bấm Tab. Liên kết mang tên là tiêu đề, và vòng focus bao quanh thẻ.',
    select: 'Không bôi chọn được chữ nằm dưới liên kết bằng chuột.',
  },
  examples: {
    basic: 'Thẻ công việc',
    late: 'Quá hạn, trên bảng kanban',
  },
} satisfies Translation<typeof english>
