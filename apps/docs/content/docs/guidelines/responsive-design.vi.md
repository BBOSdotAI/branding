<!-- en: e73064e1 -->
Một trang dùng được trên điện thoại, laptop và màn hình rộng. Thiết kế từ 360px trở lên, và kiểm tra ở 320px: đó là những gì một người thấy khi phóng cửa sổ 1280px lên 400%.

## Điều gì đổi theo màn hình

| Bề rộng | Số cột | Chuyện gì xảy ra |
|---|---|---|
| Điện thoại | 4 | Một cột. Thứ nằm bên cạnh xuống phía dưới |
| Từ 640px | 8 | Một hàng vừa hai thẻ |
| Từ 1024px | 12 | Có chỗ cho một cột phụ bên cạnh nội dung |
| Từ 1920px | 16 | Trang vẫn nằm giữa và không giãn ra |

Viết cho màn hình nhỏ trước, rồi thêm dần bằng `min-width`. Media query không đọc được biến CSS, nên các bề rộng này nằm trong CSS của bạn dưới dạng số.

```css
.cards { display: grid; gap: var(--os-space-4); }

@media (min-width: 640px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```

## Điều gì tự đổi

Một số token phụ thuộc vào thiết bị. Chỉ cần dùng tên, kích thước sẽ đi theo:

- `--os-size-display`, `--os-size-h1` và `--os-size-h2` nhỏ hơn trên điện thoại.
- `--os-control` là 36px khi dùng chuột và 44px trên màn hình cảm ứng.
- Thời lượng chuyển tiếp là 0 khi người dùng yêu cầu bớt chuyển động.

## Nội dung rộng

Trang không bao giờ cuộn ngang. Thứ gì rộng hơn màn hình thì cuộn trong khung của nó:

- [Table](/library/primitive/table) và [KanbanBoard](/library/component/kanban-board) có sẵn khung đó. Các phím mũi tên cuộn được nó.
- `pinFirst` giữ cột đầu của bảng rộng luôn nhìn thấy.
- Trong grid, viết `minmax(0, 1fr)` chứ không viết `1fr`: nếu không, một từ dài sẽ đẩy trang rộng ra.
- Địa chỉ hoặc id dài xuống dòng nhờ `overflow-wrap: anywhere`.

## Cảm ứng

- Thứ gì bấm được thì cao ít nhất 44px trên màn hình cảm ứng. Các thành phần đã làm sẵn điều này. Với phần bạn tự viết, dùng `--os-touch`.
- Không có gì chỉ tới được bằng cách rê chuột. [Tooltip](/library/primitive/tooltip) chỉ bổ sung cho những gì đã có trên màn hình.
- Thứ gì kéo được thì cũng phải di chuyển được bằng nút hoặc menu.
- Ba đến năm khu vực chính vừa trong một [AppDock](/library/component/app-dock) ở đáy màn hình.

## Cần kiểm tra gì

1. Ở 320px không có gì bị cắt, và trang không cuộn ngang.
2. Khi chữ phóng tới 200%, mọi từ vẫn đọc được.
3. Khi chỉ dùng bàn phím, thanh ghim cố định không bao giờ che phần tử đang có focus.
4. Ở ngôn ngữ dài nhất của sản phẩm, nút và tab vẫn vừa chỗ.
5. Trên điện thoại thật: khi bàn phím đang mở, vẫn thấy ô nhập và lỗi của nó.

Bề rộng của trang và khoảng cách nằm ở [Khoảng cách](/docs/foundations/spacing). Những điều cần kiểm tra ngoài bề rộng nằm ở [Khả năng tiếp cận](/docs/guidelines/accessibility).
