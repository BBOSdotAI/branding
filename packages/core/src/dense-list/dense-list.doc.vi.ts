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
} satisfies Translation<typeof english>
