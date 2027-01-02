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
    status: 'Kết quả kiểm tra giá trị, hiện thành dấu ở cuối ô. Có lỗi thì lỗi thắng. Truyền prop này từ lần hiển thị đầu, để undefined khi chưa có gì để nói: thêm vào sau thì ô là thẻ mới và mất tiêu điểm.',
    checkingLabel: 'Câu trình đọc màn hình đọc khi status="checking".',
    validLabel: 'Câu trình đọc màn hình đọc khi status="valid".',
    clearable: 'Thêm nút xoá hết chữ rồi đưa tiêu điểm về ô. Nút chỉ hiện khi có gì để xoá.',
    clearLabel: 'Tên của nút đó.',
  },
  guidelines: {
    do: {
      type: 'Đặt type và autoComplete để điện thoại hiện đúng bàn phím và tự điền những gì nó biết.',
      fix: 'Trong lỗi, nói rõ điều gì sai và cách sửa: "Dùng ngày/tháng/năm, ví dụ 28/02/2026."',
    },
    dont: {
      placeholder: 'Không dùng placeholder làm nhãn: nó biến mất khi người dùng gõ.',
      everything: 'Không kiểm tra ô không thể sai. Dùng status khi câu trả lời đến từ nơi khác, ví dụ tên còn trống hay không.',
      choice: 'Không dùng cho hộp kiểm hay nút chọn.',
    },
  },
  a11y: {
    status: 'Trình đọc màn hình báo khi bắt đầu kiểm tra và khi giá trị đúng. Riêng dấu thì không nói gì với nó.',
    description: 'Lỗi và gợi ý là phần mô tả của ô, theo thứ tự đó.',
    focus: 'Gửi biểu mẫu không thành công thì chuyển tiêu điểm tới ô sai đầu tiên để lỗi của nó được đọc.',
    touch: 'Trên màn hình cảm ứng, ô cao ít nhất bằng --os-touch (44px) và chữ ít nhất 16px để iOS không phóng to trang.',
  },
  examples: {
    hint: 'Ô nhập chữ',
    error: 'Ô nhập có lỗi',
    unit: 'Có đơn vị',
    status: 'Trong lúc kiểm tra và sau đó',
    clear: 'Có nút xoá chữ',
    sizes: 'Các cỡ',
  },
  previews: {
    hint: '<Input label="Tên công việc" name="title" placeholder="MCP Sync Server" hint="Viết ngắn gọn." />',
    error: '<Input label="Hạn hoàn thành" name="due" defaultValue="31/02/2026" error="Ngày này không tồn tại. Nhập theo ngày/tháng/năm, ví dụ 28/02/2026." />',
    unit: '<Input label="Thuế" name="tax" inputMode="decimal" defaultValue="10" end="%" />',
    status: '<><Input label="Địa chỉ" start="88os.ai/" status="checking" checkingLabel="Đang kiểm tra" defaultValue="task-os" /><Input label="Địa chỉ" start="88os.ai/" status="valid" validLabel="Hợp lệ" defaultValue="task-os" hint="Địa chỉ này còn trống." /></>',
    clear: '<Input label="Tìm" type="search" defaultValue="báo cáo quý" clearable clearLabel="Xoá chữ" />',
    sizes: '<><Input size="sm" label="Nhỏ" /><Input label="Vừa" /><Input size="lg" label="Lớn" /></>',
  },
} satisfies Translation<typeof english>
