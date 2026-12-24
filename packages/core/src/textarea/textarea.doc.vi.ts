import type { Translation } from '../doc-types.ts'
import type { doc as english } from './textarea.doc.ts'

export const doc = {
  description: 'Nhiều dòng chữ người dùng gõ vào. className, style và hidden đi vào thẻ bọc ngoài, ref và mọi prop khác vào textarea.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
  },
  guidelines: {
    do: {
      long: 'Dùng khi câu trả lời có thể dài hơn một dòng, ví dụ một lý do.',
    },
    dont: {
      placeholder: 'Không dùng placeholder làm nhãn: nó biến mất khi người dùng gõ.',
    },
  },
  a11y: {
    description: 'Lỗi và gợi ý là phần mô tả của ô, theo thứ tự đó.',
    touch: 'Trên màn hình cảm ứng, chữ ít nhất 16px để iOS không phóng to trang.',
  },
  examples: {
    reason: 'Ô nhập nhiều dòng',
  },
  previews: {
    reason: '<Textarea label="Lý do từ chối" name="reason" placeholder="Chưa có bài test cho trường hợp mất kết nối." />',
  },
} satisfies Translation<typeof english>
