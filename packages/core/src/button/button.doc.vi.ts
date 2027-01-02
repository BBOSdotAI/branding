import type { Translation } from '../doc-types.ts'
import type { doc as english } from './button.doc.ts'

export const doc = {
  description: 'Một hành động người dùng có thể làm.',
  props: {
    variant: 'Mức nổi bật của hành động. Danger dành cho việc không hoàn tác được.',
    size: 'Cao 28, 36 hoặc 44px. Trên màn hình cảm ứng, cỡ nào cũng cao ít nhất 44px.',
    loading: 'Hiện vòng quay và bỏ qua cú bấm. Nút vẫn giữ tiêu điểm.',
    iconOnly: 'Nút tròn chỉ có biểu tượng. Phải có aria-label.',
    'aria-label': 'Tên của nút khi nút không có chữ.',
  },
  guidelines: {
    do: {
      onePrimary: 'Mỗi vùng màn hình có tối đa một nút chính.',
      verb: 'Bắt đầu nhãn bằng động từ, chỉ viết hoa chữ đầu: "Tạo công việc".',
    },
    dont: {
      navigate: 'Không dùng nút để chuyển sang trang khác: hãy dùng liên kết.',
      secondClick: 'Không vô hiệu hóa nút khi đang gửi yêu cầu: hãy dùng loading.',
    },
  },
  a11y: {
    name: 'Nút nào cũng có tên: chữ trên nút, hoặc aria-label với nút chỉ có biểu tượng.',
    touch: 'Trên màn hình cảm ứng, nút cao ít nhất bằng --os-touch (44px), kể cả khi theme đặt nút thấp hơn.',
  },
  examples: {
    variants: 'Các kiểu nút',
    sizes: 'Các cỡ',
    loading: 'Trong lúc xử lý',
    icon: 'Chỉ có biểu tượng',
  },
  previews: {
    variants: '<><Button variant="primary">Tạo công việc</Button><Button>Xem chi tiết</Button><Button variant="outline">Chia sẻ</Button><Button variant="ghost">Hủy</Button><Button variant="danger">Xóa</Button></>',
    sizes: '<><Button size="sm">Nhỏ</Button><Button>Vừa</Button><Button size="lg">Lớn</Button></>',
    loading: '<Button variant="primary" loading>Đang lưu</Button>',
    icon: '<Button iconOnly aria-label="Đóng">×</Button>',
  },
} satisfies Translation<typeof english>
