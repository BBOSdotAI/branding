import type { Translation } from '../doc-types.ts'
import type { doc as english } from './approval-card.doc.ts'

export const doc = {
  description: 'Agent hỏi người trước khi hành động. Thẻ cho thấy việc sẽ làm, ai xin, quyền cần dùng và hạn, rồi gửi đúng một quyết định.',
  props: {
    requestId: 'Yêu cầu. Khóa và lỗi đi theo nó khi thẻ chuyển sang yêu cầu khác rồi quay lại.',
    revision: 'Phiên bản đang hiện. Nó được gửi kèm quyết định, và server phải từ chối bản cũ.',
    action: 'Agent sẽ làm gì.',
    requestedBy: 'Agent nào xin.',
    permission: 'Quyền nó cần.',
    expires: 'Yêu cầu còn hiệu lực đến khi nào, viết thành chữ.',
    status: 'Chỉ yêu cầu đang chờ mới có nút.',
    decidedBy: 'Ai quyết định và lúc nào.',
    reason: 'Vì sao bị từ chối.',
    primary: 'Đặt false cho mọi thẻ trong danh sách trừ thẻ đang chọn.',
    icon: 'Một svg có sẵn kích thước cạnh quyết định, ẩn với screen reader.',
    labels: 'Chữ của bạn thay cho mọi chữ tiếng Anh trên thẻ và hộp từ chối.',
    titleAs: 'Cấp của tiêu đề. Hình thức không đổi.',
    container: 'Nơi thêm hộp từ chối, khi theme đặt trên một phần của trang.',
    onApprove: 'Gửi việc duyệt. Trả về thông báo cần hiện khi server từ chối, hoặc không trả gì khi server nhận. Server Action gọi redirect thì tính là đã nhận.',
    onReject: 'Như onApprove, kèm lý do người dùng đã gõ.',
  },
  guidelines: {
    do: {
      server: 'Server phải kiểm tra người này được quyết định, yêu cầu chưa hết hạn và chưa có quyết định, và revision là bản hiện tại. Thẻ chỉ giữ được khóa khi còn ở trên trang.',
      refresh: 'Khi server đã nhận, truyền status mới: thẻ giữ khóa đến khi status hoặc revision đổi.',
      errors: 'Trả về thông báo khi yêu cầu bị từ chối: fetch không ném lỗi với 403 hay 409. Câu trả lời không phải thông báo mà cũng không để trống thì được hiện là thất bại.',
    },
    dont: {
      trust: 'Không điền action, requestedBy, permission hay expires bằng chữ do agent viết trên trình duyệt.',
      early: 'Không truyền onApprove hay onReject khi nội dung agent soạn chưa tải xong: người dùng sẽ quyết định mà chưa thấy.',
      server: 'Từ Server Component, hàm xử lý chỉ có thể là Server Action.',
    },
  },
  a11y: {
    status: 'Trạng thái nằm trong vùng status, nên quyết định mới được đọc lên.',
    locked: 'Trong lúc server trả lời, các nút vẫn focus được và được đánh dấu là vô hiệu.',
    error: 'Lời từ chối của server được đọc như một cảnh báo.',
  },
  examples: {
    pending: 'Đang chờ quyết định',
    rejected: 'Một quyết định đã qua',
  },
} satisfies Translation<typeof english>
