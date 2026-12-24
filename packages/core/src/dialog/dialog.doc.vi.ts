import type { Translation } from '../doc-types.ts'
import type { doc as english } from './dialog.doc.ts'

export const doc = {
  description: 'Hỏi lại trước một việc khó hoàn tác, hoặc chứa một biểu mẫu ngắn.',
  props: {
    title: 'Đặt tên cho hộp thoại với trình đọc màn hình, nên bắt buộc.',
    description: 'Một câu dưới tiêu đề nói rõ việc sẽ xảy ra.',
    trigger: 'Nút mở hộp thoại và nhận lại tiêu điểm.',
    actions: 'Hàng nút ở dưới cùng. Đặt một DialogClose trong đó.',
    container: 'Nơi gắn hộp thoại, dùng khi theme đặt cho một phần trang. Truyền ref, không truyền ref.current.',
    open: 'Điều khiển hộp thoại đang mở hay đóng.',
    defaultOpen: 'Mở ngay từ lần hiển thị đầu.',
    onOpenChange: 'Được gọi khi hộp thoại muốn mở hoặc đóng.',
    initialFocus: 'Phần tử nhận tiêu điểm khi hộp thoại mở.',
    finalFocus: 'Phần tử nhận tiêu điểm khi hộp thoại đóng.',
  },
  guidelines: {
    do: {
      say: 'Đặt tên nút theo việc sẽ xảy ra: "Trả lại", không phải "OK".',
      close: 'Luôn có một nút đóng mà không làm gì cả.',
    },
    dont: {
      noise: 'Không dùng hộp thoại cho tin chỉ để đọc: hãy dùng thông báo nhanh.',
      long: 'Không đặt biểu mẫu dài trong hộp thoại: hãy làm một trang riêng.',
    },
  },
  a11y: {
    keyboard: 'Khi mở, tiêu điểm ở trong hộp thoại, Escape đóng nó, và tiêu điểm quay về nút mở.',
    press: 'Bấm ra ngoài không đóng hộp thoại, nên chữ đã gõ không mất.',
  },
  examples: {
    reject: 'Hỏi lý do',
  },
  previews: {
    reject: '<Dialog title="Từ chối công việc" description="Công việc quay lại “Đang làm”." trigger={<Button>Từ chối</Button>} actions={<><Button variant="primary">Trả lại</Button><DialogClose render={<Button variant="ghost" />}>Hủy</DialogClose></>}><input aria-label="Lý do" /></Dialog>',
  },
} satisfies Translation<typeof english>
