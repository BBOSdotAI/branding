import type { Translation } from '../doc-types.ts'
import type { doc as english } from './table.doc.ts'

export const doc = {
  description: 'So sánh nhiều cột. Bảng rộng cuộn ngang bên trong khung của nó.',
  props: {
    label: 'Đặt tên cho khung với trình đọc màn hình, nên bắt buộc.',
    columns: 'Các cột theo thứ tự. numeric canh phải, wrap cho chữ dài xuống dòng, mono dành cho mã và id.',
    rows: 'Mỗi hàng có id riêng, và các ô của nó đặt theo key của cột.',
    empty: 'Chữ của riêng bạn khi không có hàng nào.',
    pinFirst: 'Cột đầu đứng yên khi các cột khác cuộn ngang. Dành cho bảng rộng hơn màn hình điện thoại.',
  },
  guidelines: {
    do: { numbers: 'Đánh dấu cột số là numeric, để các chữ số thẳng hàng.', first: 'Đặt cột gọi tên dòng lên đầu, và giữ nó ngắn khi ghim.' },
    dont: { phone: 'Không dùng bảng cho một danh sách ngắn cần mở trên điện thoại: hãy dùng DenseList.', surface: 'Không ghim cột của bảng nằm trên thẻ surface: các dòng được ghim dùng nền trang, --os-bg.' },
  },
  a11y: {
    keyboard: 'Khung nhận được tiêu điểm, và các phím mũi tên cuộn nó.',
    headers: 'Mỗi cột có tiêu đề, trình đọc màn hình đọc kèm với các ô của cột.',
    pinned: 'Phần tử nhận tiêu điểm mà bị cột ghim che sẽ được cuộn ra khỏi chỗ che.',
  },
  examples: {
    tasks: 'Công việc',
  },
  previews: {
    tasks: '<Table label="Công việc" columns={[{ key: \'id\', header: \'ID\', mono: true }, { key: \'title\', header: \'Tên\', wrap: true }, { key: \'status\', header: \'Trạng thái\' }, { key: \'hours\', header: \'Số giờ\', numeric: true }]} rows={[{ id: \'31\', cells: { id: \'TASK-031\', title: \'MCP Sync Server\', status: <StatusBadge status="progress">Đang làm</StatusBadge>, hours: \'12.5\' } }]} />',
  },
} satisfies Translation<typeof english>
