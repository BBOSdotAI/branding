import type { Translation } from '../doc-types.ts'
import type { doc as english } from './toaster.doc.ts'

export const doc = {
  description: 'Báo rằng một việc vừa xong. Đặt <Toaster /> vào trang một lần, rồi gọi toast({ title, description }) từ mã phía client.',
  props: {
    dismissLabel: 'Chữ của riêng bạn trên nút đóng thông báo.',
    label: 'Từ của riêng bạn để đặt tên cho vùng thông báo.',
    container: 'Nơi gắn thông báo, dùng khi theme đặt cho một phần trang. Truyền ref, không truyền ref.current.',
  },
  guidelines: {
    do: { first: 'Đặt Toaster trong layout, trước phần trang: thông báo thêm vào khi nó chưa có trên trang sẽ mất.' },
    dont: {
      errors: 'Không dùng thông báo nhanh cho lỗi cần xử lý: nó tự biến mất.',
      twice: 'Không đặt hai Toaster trên một trang: mỗi thông báo sẽ hiện hai lần.',
    },
  },
  a11y: {
    announced: 'Thông báo được đọc một cách nhẹ nhàng, không lấy tiêu điểm.',
    keyboard: 'F6 đến vùng thông báo, Tab đến nút đóng, và Escape đóng thông báo đang có tiêu điểm.',
    time: 'Nó biến mất sau 5 giây, trừ khi con trỏ hoặc tiêu điểm đang ở trên nó. Hiện tối đa 3 cái cùng lúc.',
  },
  examples: {
    saved: 'Sau khi lưu',
  },
  previews: {
    saved: '<><Toaster dismissLabel="Đóng" label="Thông báo" /><Button onClick={() => toast({ title: \'Đã tạo công việc\', description: \'TASK-043 đang ở mục “Chờ xếp lịch”.\' })}>Tạo công việc</Button></>',
  },
} satisfies Translation<typeof english>
