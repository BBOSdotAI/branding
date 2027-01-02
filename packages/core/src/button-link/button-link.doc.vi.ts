import type { Translation } from '../doc-types.ts'
import type { doc as english } from './button-link.doc.ts'

export const doc = {
  description: 'Liên kết có hình thức của nút, dùng để chuyển sang trang khác.',
  props: {
    variant: 'Mức nổi bật của liên kết.',
    size: 'Cao 28, 36 hoặc 44px. Trên màn hình cảm ứng, cỡ nào cũng cao ít nhất 44px.',
    href: 'Nơi liên kết dẫn tới. Bắt buộc nếu không truyền render.',
    render: 'Liên kết của router, ví dụ <Link href="/tasks" />. Nó nhận hình thức, chữ và các prop còn lại. className của nó được giữ; prop nào cả hai cùng có thì lấy của ButtonLink.',
  },
  guidelines: {
    do: {
      router: 'Truyền liên kết của router vào render để trang không phải tải lại.',
    },
    dont: {
      action: 'Không dùng cho hành động ngay trên trang: hãy dùng Button.',
      disabled: 'Không vô hiệu hóa liên kết. Khi chưa có nơi để đến thì đừng hiện nó.',
    },
  },
  a11y: {
    link: 'Nó được đọc và hoạt động như liên kết: Enter mở nó, và có thể mở trong tab mới.',
    touch: 'Trên màn hình cảm ứng, liên kết cao ít nhất bằng --os-touch (44px), kể cả khi theme đặt nút thấp hơn.',
  },
  examples: {
    link: 'Liên kết dạng nút',
    render: 'Dùng liên kết của router',
  },
  previews: {
    link: '<ButtonLink href="#tasks">Xem công việc</ButtonLink>',
    render: '<ButtonLink variant="primary" render={<a href="#new" />}>Tạo công việc</ButtonLink>',
  },
} satisfies Translation<typeof english>
