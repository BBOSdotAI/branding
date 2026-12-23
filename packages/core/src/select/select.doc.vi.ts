import type { Translation } from '../doc-types.ts'
import type { doc as english } from './select.doc.ts'

export const doc = {
  description: 'Chọn một mục trong danh sách, dùng ô chọn có sẵn của trình duyệt. Đặt các thẻ option bên trong. className, style và hidden đi vào thẻ bọc ngoài, ref và mọi prop khác vào select.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
  },
  guidelines: {
    do: {
      many: 'Dùng khi danh sách quá dài so với nút chọn.',
    },
    dont: {
      few: 'Không dùng để chọn giữa hai, ba thứ mà người dùng cần so sánh: hãy dùng nút chọn.',
    },
  },
  a11y: {
    native: 'Trình duyệt vẽ danh sách nên bàn phím và trình đọc màn hình hoạt động như mọi nơi khác.',
    touch: 'Trên màn hình cảm ứng, ô cao ít nhất bằng --os-touch (44px) và chữ ít nhất 16px.',
  },
  examples: {
    priority: 'Ô chọn',
  },
} satisfies Translation<typeof english>
