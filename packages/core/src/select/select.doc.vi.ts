import type { Translation } from '../doc-types.ts'
import type { doc as english } from './select.doc.ts'

export const doc = {
  description: 'Chọn một mục trong danh sách. Đặt thẻ option bên trong thì đó là ô chọn của trình duyệt, ref và mọi prop khác đi vào select. Truyền options thì đó là một nút kèm danh sách do chúng tôi vẽ, ref đi vào nút. className, style và hidden đi vào thẻ bọc ngoài.',
  props: {
    label: 'Tên của ô, luôn hiển thị.',
    hint: 'Lời giúp đỡ bên dưới ô.',
    error: 'Điều gì sai và cách sửa. Có lỗi thì ô bị đánh dấu không hợp lệ.',
    size: 'Cao 28, 36 hoặc 44px. Trên màn hình cảm ứng, cỡ nào cũng cao ít nhất 44px. Nếu là số thì đó là thuộc tính size của trình duyệt, tính theo dòng.',
    options: 'Các dòng của danh sách do chúng tôi vẽ, có thể chia nhóm: một dòng mô tả dưới nhãn, một thông tin ngắn ở cuối, một svg 16px ở đầu. Bỏ prop này nếu dùng thẻ option. Các prop bên dưới chỉ có tác dụng cùng với nó, trừ name, disabled và required.',
    value: 'Giá trị đang chọn, khi mã của bạn giữ nó. null: chưa chọn gì.',
    defaultValue: 'Giá trị được chọn lúc đầu.',
    onValueChange: 'Được gọi với giá trị mới.',
    placeholder: 'Hiện khi chưa chọn gì.',
    name: 'Gửi giá trị cùng biểu mẫu dưới tên này.',
    disabled: 'Không chọn được gì.',
    required: 'Chưa chọn thì biểu mẫu không gửi được.',
    container: 'Nơi gắn danh sách, dùng khi theme đặt cho một phần trang. Truyền ref, không truyền ref.current.',
  },
  guidelines: {
    do: {
      many: 'Dùng khi danh sách quá dài so với nút chọn.',
      plain: 'Dùng thẻ option khi mỗi dòng chỉ có chữ, nhất là trên điện thoại: trình duyệt hiện bảng chọn riêng ở đó. Dùng options khi một dòng cần mô tả, thông tin hoặc biểu tượng.',
    },
    dont: {
      few: 'Không dùng để chọn giữa hai, ba thứ mà người dùng cần so sánh: hãy dùng nút chọn.',
      search: 'Không dùng cho hơn khoảng hai mươi lựa chọn: hãy dùng Combobox để người dùng gõ tìm.',
    },
  },
  a11y: {
    native: 'Với thẻ option, trình duyệt vẽ danh sách nên bàn phím và trình đọc màn hình hoạt động như mọi nơi khác.',
    keyboard: 'Với options: phím mũi tên, Home và End để di chuyển, gõ chữ để tới một dòng, Enter để chọn, Escape để đóng và trả lại tiêu điểm.',
    touch: 'Trên màn hình cảm ứng, ô cao ít nhất bằng --os-touch (44px) và chữ ít nhất 16px.',
  },
  examples: {
    priority: 'Ô chọn',
    options: 'Có nhóm và mô tả',
  },
  previews: {
    priority: '<Select label="Mức ưu tiên" name="priority" defaultValue="P2"><option value="P0">P0 Nghiêm trọng</option><option value="P1">P1 Cao</option><option value="P2">P2 Bình thường</option><option value="P3">P3 Thấp</option></Select>',
    options: '<Select label="Mô hình" name="model" defaultValue="balanced" options={[{ label: \'Hằng ngày\', options: [{ value: \'fast\', label: \'Nhanh\', description: \'Câu trả lời ngắn và chỉnh sửa nhỏ\', meta: \'8k\' }, { value: \'balanced\', label: \'Cân bằng\', description: \'Hầu hết công việc\', meta: \'32k\' }] }, { label: \'Việc dài\', options: [{ value: \'deep\', label: \'Sâu\', description: \'Kế hoạch, rà soát và tệp dài\', meta: \'128k\' }, { value: \'private\', label: \'Sâu, riêng tư\', description: \'Gói này chưa có\', meta: \'128k\', disabled: true }] }]} />',
  },
} satisfies Translation<typeof english>
