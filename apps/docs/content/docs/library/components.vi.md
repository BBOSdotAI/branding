<!-- en: 1834aa2f -->
[Thành phần](/library/component) được ghép từ primitive để làm một việc. Vài mục là phần của mọi sản phẩm: thanh trên cùng, trạng thái trống, biểu đồ. Phần lớn là cho việc với agent và công việc: một lần duyệt, trạng thái của một lần chạy, một công việc trên bảng. Chúng làm nên nét riêng của màn hình 88OS, và có luật về dữ liệu, không chỉ về hình thức.

## Trạng thái đến từ máy chủ

Thành phần hiện trạng thái mà nó nhận được, và không bao giờ tự nghĩ ra. `AgentStatus` chỉ nhấp nháy khi trạng thái là `running`, nên chỉ truyền `running` khi có thứ đang chạy thật.

```tsx
<AgentStatus state={run.state} />
```

Máy chủ của bạn có lẽ đặt tên trạng thái theo cách riêng. Hãy chuyển đổi ở một chỗ: [Mở rộng](/docs/customization/extending) có ví dụ.

## Quyết định có giao ước

[ApprovalCard](/library/component/approval-card) gửi id và phiên bản mà con người đã thấy. Hàm của bạn không trả về gì khi máy chủ chấp nhận, hoặc trả về câu cần hiện khi máy chủ từ chối:

```tsx
async function approve(id: string | number, revision: string | number) {
  const response = await fetch(`/api/requests/${id}/approve`, { method: 'POST', body: JSON.stringify({ revision }) })
  if (!response.ok) return 'This request has changed. Load it again before you decide.'
}
```

Mọi thành phần gửi yêu cầu đến máy chủ đều làm như vậy, kể cả [ReviewTrail](/library/component/review-trail), [ToolCall](/library/component/tool-call) và [ChatComposer](/library/component/chat-composer).

Các nút bị khóa cho đến khi có câu trả lời. Ai được quyết định, yêu cầu đã hết hạn chưa và phiên bản có phải bản hiện tại không là việc của máy chủ: trang có thể đã cũ, hoặc bị sửa bằng tay.

## Chưa biết khác với không có

Truyền `null` cho giá trị chưa biết, như dung lượng lưu trữ của [CloudComputerCard](/library/component/cloud-computer-card) hoặc một ngày của [LineChart](/library/component/line-chart). Thẻ thứ nhất nói là chưa biết, biểu đồ thì để trống một khoảng. Trong [UsageMeter](/library/component/usage-meter), một phần chưa biết thì tổng cũng chưa biết. Số 0 sẽ bị đọc như một sự thật.

## Chữ và ngày tháng

Hãy truyền chữ đã sẵn sàng để đọc. Thành phần không định dạng ngày, vì chỉ bạn biết ngôn ngữ và múi giờ. Chỉ `UsageMeter` tự viết số và tiền, theo `locale` và loại tiền mà bạn đưa vào. [Giọng văn và nội dung](/docs/foundations/voice) có các luật này.

## Luật chung

Đây là các luật đúng cho nhiều hơn một thành phần:

<!-- include: design components -->
