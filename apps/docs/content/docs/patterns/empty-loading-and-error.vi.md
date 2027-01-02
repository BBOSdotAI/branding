<!-- en: 4edfce33 -->
Danh sách không chỉ là các dòng của nó. Khi dữ liệu chưa tới, khi chưa có gì, và khi không tải được, chính chỗ đó phải nói ra. Hãy chuyển danh sách ở trên qua từng trạng thái.

## Năm trạng thái của một danh sách

| Trạng thái | Thứ nằm ở đó | Nó nói gì |
|---|---|---|
| Đang tải | [`Skeleton`](/library/primitive/skeleton) | Điều gì đang tới |
| Chưa có gì | [`EmptyState`](/library/component/empty-state) kèm một hành động | Vì sao trống và cách thêm mục đầu tiên |
| Không khớp | Nội dung `empty` của [`Table`](/library/primitive/table) | Bộ lọc đang ẩn các dòng, và cách xóa lọc |
| Lỗi | `EmptyState` có `role="alert"` | Điều gì đã xảy ra, dữ liệu có mất không, và “Thử lại” |
| Có dòng | Chính danh sách | |

Hãy tách chúng ngay trong dữ liệu. Danh sách trống và danh sách tải lỗi trông như nhau khi cả hai đều là `[]`.

```tsx
type Tasks = { state: 'loading' } | { state: 'failed' } | { state: 'ready', rows: Task[] }
```

## Đang tải

- Đặt `Skeleton` ở chỗ các dòng sẽ hiện, để trang không bị nhảy. `lines` là số thanh của nó.
- `label` nói điều gì đang tải, cho trình đọc màn hình: “Đang tải công việc”.
- Đừng dùng nó trong lúc agent làm việc: không ai biết kết quả có hình dạng gì. Hãy hiện [RunTimeline](/library/component/run-timeline) với những bước đã xong.
- Tiêu đề và bộ lọc của trang đứng yên tại chỗ. Chỉ danh sách là chờ.

## Chưa có gì

```tsx
<EmptyState title="No tasks yet" action={<Button variant="primary">Create task</Button>}>
  Create the first task, or send one to the Telegram bot.
</EmptyState>
```

Khi màn hình này không tạo được mục mới, hãy nói điều gì làm mục xuất hiện, và bỏ hành động đi. Đừng hiện trạng thái trống khi dữ liệu còn đang tới.

## Lỗi

Nói ngay tại chỗ của nội dung, và để phần còn lại của trang vẫn chạy. “Không kết nối được máy chủ. Dữ liệu của bạn vẫn an toàn.” trả lời câu hỏi đầu tiên của người dùng. Nút bấm hỏi lại máy chủ và hiện `Skeleton` trong lúc chờ.

Lỗi cần xử lý thì không bao giờ là thông báo nhanh, vì nó tự biến mất. Lỗi bên trong biểu mẫu thì nằm lại [trong biểu mẫu](/docs/patterns/forms).

## Chưa biết khác với không có

Giá trị không tới được là “n/a”, và thanh chưa có giá trị thì nhận `null`. Số 0 sẽ bị đọc như một sự thật. Luật này nằm ở trang [Component](/docs/components/components#unknown-is-not-zero).

Bốn trạng thái chưa có dòng nào đều có trong [Lịch sử chạy](/library/screen/run-history), một trang để chép.
