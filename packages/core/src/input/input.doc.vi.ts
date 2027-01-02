import type { Translation } from '../doc-types.ts'
import type { doc as english } from './input.doc.ts'

export const doc = {
  description: 'Một dòng chữ người dùng gõ vào. className, style và hidden đi vào thẻ bọc ngoài, ref và mọi prop khác vào input.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
    size: 'Cao 28, 36 hoặc 44px. Trên màn hình cảm ứng, cỡ nào cũng cao ít nhất 44px. Nếu là số thì đó là thuộc tính size của trình duyệt, tính theo ký tự.',
    start: 'Biểu tượng hoặc đơn vị đứng trước chữ.',
    end: 'Đơn vị, phím tắt hoặc nút nhỏ đứng sau chữ.',
  },
  guidelines: {
    do: {
      type: 'Đặt type và autoComplete để điện thoại hiện đúng bàn phím và tự điền những gì nó biết.',
      fix: 'Trong lỗi, nói rõ điều gì sai và cách sửa: "Dùng ngày/tháng/năm, ví dụ 28/02/2026."',
    },
    dont: {
      placeholder: 'Không dùng placeholder làm nhãn: nó biến mất khi người dùng gõ.',
      choice: 'Không dùng cho hộp kiểm hay nút chọn.',
    },
  },
  a11y: {
    description: 'Lỗi và gợi ý là phần mô tả của ô, theo thứ tự đó.',
    focus: 'Gửi biểu mẫu không thành công thì chuyển tiêu điểm tới ô sai đầu tiên để lỗi của nó được đọc.',
    touch: 'Trên màn hình cảm ứng, ô cao ít nhất bằng --os-touch (44px) và chữ ít nhất 16px để iOS không phóng to trang.',
  },
  examples: {
    hint: 'Ô nhập chữ',
    error: 'Ô nhập có lỗi',
    unit: 'Có đơn vị',
    sizes: 'Các cỡ',
  },
  previews: {
    hint: '<Input label="Tên công việc" name="title" placeholder="MCP Sync Server" hint="Viết ngắn gọn." />',
    error: '<Input label="Hạn hoàn thành" name="due" defaultValue="31/02/2026" error="Ngày này không tồn tại. Nhập theo ngày/tháng/năm, ví dụ 28/02/2026." />',
    unit: '<Input label="Thuế" name="tax" inputMode="decimal" defaultValue="10" end="%" />',
    sizes: '<><Input size="sm" label="Nhỏ" /><Input label="Vừa" /><Input size="lg" label="Lớn" /></>',
  },
} satisfies Translation<typeof english>
