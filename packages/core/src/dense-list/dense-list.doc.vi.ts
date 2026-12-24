import type { Translation } from '../doc-types.ts'
import type { doc as english } from './dense-list.doc.ts'

export const doc = {
  description: 'Danh sách các mục để mở. Trên điện thoại nhanh hơn bảng.',
  props: {
    items: 'Mỗi hàng một liên kết; mỗi href chỉ dùng một lần. lead là id hoặc mã, note là dòng thứ hai, badge là phần đứng cuối hàng, current đánh dấu hàng đang mở bên cạnh danh sách, render nhận liên kết của router.',
  },
  guidelines: {
    do: { name: 'Đặt tên cho danh sách bằng aria-label, hoặc đặt một tiêu đề phía trên.' },
    dont: { actions: 'Không đặt nút vào badge: cả hàng là một liên kết.' },
  },
  a11y: {
    keyboard: 'Mỗi hàng là một điểm dừng Tab, và vòng tiêu điểm bao quanh cả hàng.',
    touch: 'Một hàng cao ít nhất --os-touch (44px).',
  },
  examples: {
    tasks: 'Công việc',
    approvals: 'Dòng thứ hai và hàng đang chọn',
  },
  previews: {
    tasks: '<DenseList aria-label="Công việc" items={[{ href: \'#task-042\', lead: \'TASK-042\', title: \'UX giao việc trên Telegram\', badge: <StatusBadge status="todo">Cần làm</StatusBadge> }, { href: \'#task-031\', lead: \'TASK-031\', title: \'MCP Sync Server\', badge: <StatusBadge status="progress">Đang làm</StatusBadge> }]} />',
    approvals: '<DenseList aria-label="Đang chờ duyệt" items={[{ href: \'#r12\', title: \'Đăng 12 bài lên trang công ty\', note: \'Publish Agent · Hết hạn 17:00, 24/12\', current: true }, { href: \'#r15\', title: \'Gửi 80 email gia hạn\', note: \'Sales Agent · Hết hạn 09:00, 26/12\' }]} />',
  },
} satisfies Translation<typeof english>
