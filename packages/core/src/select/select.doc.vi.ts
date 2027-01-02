import type { Translation } from '../doc-types.ts'
import type { doc as english } from './select.doc.ts'

export const doc = {
  description: 'Chọn một mục trong danh sách, dùng ô chọn có sẵn của trình duyệt. Đặt các thẻ option bên trong. className, style và hidden đi vào thẻ bọc ngoài, ref và mọi prop khác vào select.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
    size: 'Cao 28, 36 hoặc 44px. Trên màn hình cảm ứng, cỡ nào cũng cao ít nhất 44px. Nếu là số thì đó là thuộc tính size của trình duyệt, tính theo dòng.',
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
  previews: {
    priority: '<Select label="Mức ưu tiên" name="priority" defaultValue="P2"><option value="P0">P0 Nghiêm trọng</option><option value="P1">P1 Cao</option><option value="P2">P2 Bình thường</option><option value="P3">P3 Thấp</option></Select>',
  },
} satisfies Translation<typeof english>
