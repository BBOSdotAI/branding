import type { Translation } from '../doc-types.ts'
import type { doc as english } from './field.doc.ts'

export const doc = {
  description: 'Nhãn, gợi ý và lỗi bao quanh một ô điều khiển. Input, Textarea và Select đã có sẵn phần này. className, style và hidden đi vào thẻ bọc ngoài. children là một hàm, nên chỉ dùng trong Client Component.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
    children: 'Vẽ ô điều khiển. Trải những gì nhận được lên ô đó.',
    id: 'Id của ô. Để trống thì tự sinh.',
    'aria-describedby': 'Thêm các đoạn mô tả ô, được đọc sau lỗi và gợi ý.',
    'aria-invalid': 'Đánh dấu ô không hợp lệ khi thông báo nằm ở chỗ khác.',
  },
  guidelines: {
    do: {
      ownControl: 'Dùng cho ô điều khiển mà gói chưa có, ví dụ ô chọn màu.',
      placeFix: 'Trong lỗi, nói rõ điều gì sai và cách sửa.',
    },
    dont: {
      wrapTwice: 'Không bọc Input, Textarea hay Select trong nó: chúng đã có nhãn riêng.',
    },
  },
  a11y: {
    spread: 'Ô chỉ có tên và mô tả khi nhận id, aria-describedby và aria-invalid.',
    focus: 'Lỗi được đọc khi ô của nó nhận tiêu điểm. Gửi biểu mẫu không thành công thì chuyển tiêu điểm tới ô sai đầu tiên.',
  },
  examples: {
    colour: 'Ô điều khiển của riêng bạn',
  },
  previews: {
    colour: '<Field label="Màu dự án" hint="Hiện trên bảng.">{(control) => <input type="color" {...control} />}</Field>',
  },
} satisfies Translation<typeof english>
