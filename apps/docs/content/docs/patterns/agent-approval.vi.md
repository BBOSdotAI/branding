<!-- en: 836d545d -->
Agent hỏi trước khi làm điều khó hoàn tác, hoặc điều cần một quyền mà nó không có. Một người đọc yêu cầu, xem những gì đã chuẩn bị, và quyết định một lần. Hãy chọn câu trả lời của máy chủ ở trên, rồi bấm Approve hoặc Reject.

## Nêu bốn thông tin

[ApprovalCard](/library/component/approval-card) có một prop cho mỗi thông tin. Cả bốn đến từ máy chủ của bạn, không bao giờ lấy từ chữ do agent viết trong trình duyệt.

| Thông tin | Prop tương ứng | Ví dụ |
|---|---|---|
| Điều sắp xảy ra | `action` | Đăng 12 bài lên trang công ty |
| Ai yêu cầu | `requestedBy` | Agent đăng bài |
| Quyền cần có | `permission` | Đăng bài lên Facebook |
| Khi nào yêu cầu hết hạn | `expires` | Hôm nay 17:00 |

Viết `action` sao cho chỉ đọc nó cũng đủ cân nhắc: một động từ, một con số và một nơi. “Chạy công việc” nói quá ít để quyết định.

## Cho xem những gì đã chuẩn bị

Đặt nội dung đó vào trong thẻ, đầy đủ: đoạn chữ sẽ gửi, bảng các giá trị sẽ đổi, hoặc một [ArtifactList](/library/component/artifact-row) gồm các file. Nó thuộc về phiên bản đang hiện trên màn hình.

Khi nội dung chưa tải xong, hãy bỏ `onApprove` và `onReject`. Khi đó thẻ không có nút, và không ai quyết định khi chưa xem. Hiện chữ của agent dưới dạng chữ, không bao giờ dưới dạng HTML.

## Gửi một quyết định

Thẻ gửi id và phiên bản mà người đó đã thấy. Không trả về gì khi máy chủ chấp nhận, hoặc trả về câu cần hiện khi máy chủ từ chối:

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (response.status === 409) return 'This request has changed. Load it again before you decide.'
  if (!response.ok) return 'You may not decide on this request.'
}
```

- Cả hai nút bị khóa cho đến khi có câu trả lời.
- Từ chối thì phải ghi lý do trong một hộp thoại. Agent nhận được lý do đó.
- Sau khi máy chủ chấp nhận, truyền `status` mới cùng `decidedBy`, và `reason` nếu bị từ chối.

## Khi câu trả lời đến muộn hoặc là không

| Điều đã xảy ra | Người dùng thấy gì |
|---|---|
| Máy chủ từ chối một phiên bản cũ | Câu của bạn, kèm phiên bản mới trong thẻ để đọc lại |
| Yêu cầu đã hết hạn | `status="expired"`, không còn nút |
| Người khác đã quyết định trước | Quyết định của họ, trong `status` và `decidedBy` |
| Máy chủ không trả lời | Câu trong `labels.error`, và cả hai nút lại bấm được |

Máy chủ quyết định ai được duyệt, yêu cầu đã hết hạn chưa và phiên bản có phải bản hiện tại không. Thẻ chỉ hiện điều đó.

## Khi có nhiều yêu cầu

Trong danh sách, truyền `primary={false}` cho mọi thẻ trừ thẻ đang chọn, để chỉ một nút nổi lên. Trên điện thoại, một [DenseList](/library/component/dense-list) mở từng yêu cầu thì đọc nhanh hơn.

Trạng thái mới được trình đọc màn hình đọc lên, lời từ chối được đọc như một cảnh báo, và các nút bị khóa vẫn giữ focus. Với tài liệu gửi qua gửi lại, dùng [ReviewTrail](/library/component/review-trail). Muốn có cả trang, bắt đầu từ [Duyệt việc của agent](/library/screen/agent-approval).
