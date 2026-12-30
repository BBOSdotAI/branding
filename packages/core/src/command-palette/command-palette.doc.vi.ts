import type { Translation } from '../doc-types.ts'
import type { doc as english } from './command-palette.doc.ts'

export const doc = {
  description: 'Tìm và chạy một lệnh bằng bàn phím, mở bằng Ctrl K hoặc ⌘K.',
  props: {
    groups: 'Các lệnh, xếp dưới tiêu đề nhóm. Mỗi id chỉ dùng một lần. Từ khóa giúp tìm ra lệnh nhưng không hiển thị. Phím tắt chỉ để hiển thị: bảng lệnh không gắn phím đó.',
    onSelect: 'Chạy một lệnh. Lúc này bảng lệnh đã đóng, nên thứ lệnh đó mở ra giữ được tiêu điểm.',
    open: 'Bảng lệnh đang mở hay đóng, khi dự án tự giữ giá trị này.',
    defaultOpen: 'Mở ngay từ lần hiển thị đầu.',
    onOpenChange: 'Được gọi khi bảng lệnh muốn mở hoặc đóng.',
    trigger: 'Một nút mở bảng lệnh, cho người không biết phím tắt.',
    hotkey: 'Ctrl K hoặc ⌘K mở và đóng bảng lệnh. Nó chiếm phím tắt của trình duyệt.',
    label: 'Từ của riêng bạn để đặt tên cho bảng lệnh, ô tìm và danh sách.',
    placeholder: 'Chữ của riêng bạn trong ô tìm còn trống.',
    emptyLabel: 'Chữ của riêng bạn khi không tìm thấy gì.',
    closeLabel: 'Từ của riêng bạn để đặt tên cho phím Esc trên màn hình, bấm vào sẽ đóng bảng lệnh.',
    container: 'Nơi gắn bảng lệnh, dùng khi theme đặt cho một phần trang. Truyền ref, không truyền ref.current.',
  },
  guidelines: {
    do: {
      verbs: 'Đặt tên lệnh theo việc nó làm: "Tạo công việc".',
      button: 'Đưa thêm một nút mở: điện thoại không có Ctrl K.',
    },
    dont: {
      only: 'Không để bảng lệnh là cách duy nhất để làm một việc.',
      twice: 'Không đặt hai bảng lệnh có phím tắt trên một trang: không biết trước phím sẽ mở cái nào.',
    },
  },
  a11y: {
    keyboard: 'Ctrl K hoặc ⌘K mở bảng lệnh, phím mũi tên di chuyển, Enter chạy lệnh đang được tô, Escape đóng. Tiêu điểm quay về chỗ cũ.',
    search: 'Gõ chữ sẽ tìm lệnh theo tên và phần chi tiết trước, rồi tới từ khóa, không phân biệt hoa thường hay dấu.',
    once: 'Mỗi lệnh chạy một lần: giữ Enter, phím Space khi ô tìm trống và Enter của bộ gõ không chạy thêm gì.',
  },
  examples: {
    commands: 'Lệnh và công việc',
  },
  previews: {
    commands: '<CommandPalette hotkey={false} label="Danh sách lệnh" placeholder="Tìm lệnh" emptyLabel="Không có kết quả" closeLabel="Đóng" trigger={<Button>Tìm</Button>} groups={[{ label: \'Hành động\', items: [{ id: \'create\', label: \'Tạo công việc\', shortcut: \'C\' }] }, { label: \'Công việc\', items: [{ id: \'task-031\', label: \'MCP Sync Server\', detail: \'TASK-031\' }] }]} onSelect={(id) => console.log(id)} />',
  },
} satisfies Translation<typeof english>
