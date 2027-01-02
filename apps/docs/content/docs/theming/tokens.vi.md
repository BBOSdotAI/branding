<!-- en: 50b592af -->
Token là một quyết định có tên: `--os-bg` là nền của trang, dù hôm nay nó màu gì. Thành phần và màn hình dùng tên, còn theme quyết định giá trị.

## Tên nói giá trị dùng để làm gì

Không có `grey-500` để chọn. Màu được đặt tên theo vị trí hoặc ý nghĩa: `tile`, `muted`, `border-strong`, `status-review`, `accent`. Nhờ vậy theme có thể chuyển trang sang sáng, hoặc dự án có thể thêm một màu, mà không thành phần nào cần biết.

| Nhóm | Tên | Dùng cho |
|---|---|---|
| Màu | `bg`, `tile`, `surface`, `text`, `border`, `accent`, `status-…`, `priority-…` | Bề mặt, chữ, đường kẻ, màu riêng của dự án và vài tín hiệu |
| Chữ | `font-…`, `size-…`, `tracking-…` | Phông chữ và cỡ chữ |
| Kích thước | `space-…`, `radius`, `radius-…`, `stroke`, `control`, `touch` | Khoảng cách, góc bo, đường kẻ và chiều cao của điều khiển |
| Độ nổi | `shadow-card`, `shadow-overlay` | Bóng quanh thẻ, và quanh thứ mở ra trên trang |
| Lớp | `z-…` | Cái gì nằm trên cái gì |
| Chuyển động | `duration-…`, `ease-…` | Một thay đổi kéo dài bao lâu, và đường cong của nó |

[Biến CSS](/docs/theming/css-variables) liệt kê tất cả kèm giá trị.

## Một file nguồn

`packages/tokens/tokens.json` chứa mọi token, theo định dạng của [Design Tokens Community Group](https://www.designtokens.org): giá trị nằm trong `$value`. Kiểu dáng của thành phần, CSS của gói, trang web này, `DESIGN.md` và dòng lệnh đều đọc file đó. Không nơi nào chép lại giá trị bằng tay.

Theme là file thứ hai, chỉ chứa phần khác, như `packages/tokens/themes/light.json`.

## Giá trị theo người đọc

Một số token đổi theo thiết bị. Điều khiển cao hơn trên màn hình cảm ứng, tiêu đề nhỏ hơn trên điện thoại, và thời lượng chuyển tiếp là 0 khi người dùng muốn giảm chuyển động. Việc này nằm trong token, nên code của bạn chỉ cần dùng tên là có.

## Luật của một phong cách

File đó cũng ghi phong cách được dùng gì, như gradient và bóng đổ không phải token. `88os check` đọc giới hạn từ đó, nên nền tảng mới đổi luôn cả phần kiểm tra cùng với giá trị.

## Hiện còn tạm thời

Cả hai theme được đánh dấu `temporary` trong nguồn, và trang web hiện dấu đó. Khi nền tảng được chốt, giá trị và dấu sẽ đổi. Tên được định để giữ nguyên.
