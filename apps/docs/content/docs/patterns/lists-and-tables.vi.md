<!-- en: 992c0e68 -->
Người ta mở danh sách để tìm một thứ hoặc để so sánh vài thứ. Bộ lọc nằm phía trên, tên của mỗi dòng đứng trước, và không có gì bị ẩn mà không nói ra. Hãy lọc bảng ở trên cho tới khi trống, rồi xóa lọc.

## Bảng, danh sách hay kanban

| Người dùng muốn | Dùng |
|---|---|
| So sánh nhiều giá trị cạnh nhau | [`Table`](/library/primitive/table) |
| Mở một mục, kể cả trên điện thoại | [`DenseList`](/library/component/dense-list) |
| Xem mỗi công việc đang ở đâu | [`KanbanBoard`](/library/component/kanban-board) |
| Theo dõi các bước của một lượt chạy | [`RunTimeline`](/library/component/run-timeline) |

## Các cột

- Cột gọi tên dòng đứng đầu tiên.
- `numeric` căn số sang phải, để các chữ số thẳng hàng. Tiền cũng là số, và luôn kèm loại tiền.
- `mono` dành cho mã và id. `wrap` cho phép chữ dài xuống dòng.
- Trạng thái là một [StatusBadge](/library/component/badge): một chấm và một từ, không bao giờ chỉ có màu.
- Để mở một dòng, hãy biến tên của nó thành liên kết. Cả dòng bấm được thì bàn phím không tới được.

```tsx
<Table label="Tasks" pinFirst columns={[{ key: 'title', header: 'Title' }, { key: 'hours', header: 'Hours', numeric: true }]} rows={rows} />
```

## Lọc và sắp xếp

`Table` hiện các dòng theo đúng thứ tự bạn đưa. Hãy lọc và sắp xếp trước đó, trong code của bạn hoặc trên máy chủ.

1. Đặt bộ lọc vào `filters` của [PageHeader](/library/component/page-header). Mỗi bộ lọc có nhãn nhìn thấy được.
2. Nói còn bao nhiêu dòng trong một `role="status"`, để trình đọc màn hình nghe được thay đổi.
3. Sau khi bộ lọc đổi, quay về trang đầu tiên.
4. Giữ bộ lọc, thứ tự và số trang trong địa chỉ, để nút Quay lại và liên kết chia sẻ đều dùng được.

## Khi không có gì khớp

Giữ nguyên bộ lọc và hàng tiêu đề của bảng. Truyền điều đã xảy ra và một lối ra vào `empty`:

```tsx
<Table label="Tasks" columns={columns} rows={[]} empty={<>No task matches. <Button size="sm" onClick={clear}>Clear filters</Button></>} />
```

Danh sách hoàn toàn chưa có dòng nào là một trạng thái khác: xem [Trống, đang tải và lỗi](/docs/patterns/empty-loading-and-error).

## Trên điện thoại

- Bảng rộng cuộn trong khung riêng của nó. Trang thì không.
- `pinFirst` giữ cột đầu luôn nhìn thấy. Dùng nó trên nền trang, không dùng trên thẻ: các ô được ghim có màu của trang.
- Với danh sách ngắn gồm những thứ để mở, hãy hiện `DenseList` thay cho bảng.

## Danh sách dài

[Pagination](/library/primitive/pagination) nằm dưới danh sách, và bỏ đi khi mọi thứ vừa trong một trang. Số trang bắt đầu từ 1. Hãy hỏi máy chủ từng trang một khi có nhiều dòng hơn số người ta đọc.
