<!-- en: dd862a80 -->
Theme là một file CSS đặt các biến `--os-*`. Nó không cần bước build, cũng không cần sửa thành phần nào.

```css app/theme.css
:root {
  --os-radius: 8px;
  --os-radius-sm: 4px;
  --os-radius-lg: 12px;
  --os-size-body: 17px;
}
```

Import file đó một lần trong layout gốc. Khi nằm ngoài layer, hoặc trong layer `theme` hay `base`, nó thắng giá trị mặc định.

## Chọn màu nhấn

Hệ thống là đen và trắng. `--os-accent` là màu duy nhất mà một dự án thêm vào. Nó dùng cho nút chính, thứ đang được chọn hoặc đang chạy, tiêu điểm bàn phím, đường của biểu đồ và các hạt. Trạng thái, mức ưu tiên và lỗi giữ màu riêng.

Đặt nó cho cả hai theme, cùng với màu của chữ nằm trên nó:

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-accent: #6aa5ff;
  --os-on-accent: #000000;
}

[data-theme="light"] {
  --os-accent: #0b57d0;
  --os-on-accent: #ffffff;
}
```

Bạn không phải tự viết đoạn này. Nút **Giao diện** ở đầu trang web này có bốn màu đã được kiểm tra trong cả hai theme. Chọn một màu, cả trang web sẽ theo, kể cả Thư viện. Sau đó bấm **Chép theme** và dán kết quả vào file của bạn.

Màu của riêng bạn cần đạt 4.5:1 so với `--os-on-accent`, và 4.5:1 so với nền trang ở nơi nó dùng cho chữ.

## Đổi một màu

Màu của theme tối và theme sáng khác nhau, nên hãy đặt cho cả hai:

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-surface: #101418;
}

[data-theme="light"] {
  --os-surface: #f1f4f7;
}
```

Sau đó kiểm tra độ tương phản: 4.5:1 cho chữ trên bề mặt của nó, 3:1 cho chấm và vòng focus. Giá trị mặc định đạt mức này, và đổi một màu có thể làm hỏng nhiều cặp.

## Đổi phông chữ

Nạp phông chữ, rồi ghi tên nó:

```css app/theme.css
:root {
  --os-font-sans: "Source Sans 3", system-ui, sans-serif;
}
```

Tiêu đề sẽ theo. Muốn tiêu đề có phông riêng, hãy đặt cả `--os-font-display`.

## Theme cho một phần của trang

Đặt biến trên bất kỳ phần tử nào, mọi thứ bên trong sẽ theo. Năm điều cần biết:

- Hộp thoại mở ra trong `<body>`, nên không nhận các biến đó. Truyền `container` là ref của một phần tử bên trong phần ấy. Nếu phần tử đó, hoặc phần tử bao nó, có transform hay z-index thì hộp thoại bị nhốt ở đó.
- Phần nào đổi `--os-font-sans` thì đặt cả `--os-font-display`, vì tiêu đề đọc biến này từ `:root`.
- Phần nào đổi `--os-text` thì đặt cả `--os-accent`, trừ khi bạn đã chọn màu nhấn.
- Phần nào đổi `--os-accent` thì đặt cả `--os-ring`, màu của vòng tiêu điểm bàn phím: `color-mix(in srgb, var(--os-accent) 75%, transparent)`.
- Phần nào đổi `--os-priority-p0` thì đặt cả `--os-danger`.
- Mỗi phần cần `background` và `color` riêng.

## Điều theme không thể bỏ đi

Có những điều đúng trong mọi theme. Điều khiển trên màn hình cảm ứng cao ít nhất bằng `--os-touch`. Chuyển tiếp dừng lại khi người dùng muốn giảm chuyển động. Focus của bàn phím nhìn thấy được. Trạng thái luôn được viết ra, không chỉ tô màu.

## Trước khi đổi nhiều

`88os check` báo màu hex cả trong theme, vì nó không phân biệt được theme với lỗi. Ghi lý do trên cùng dòng thì được chấp nhận:

```css
--os-surface: #101418; /* os-allow: colours of the customer */
```

Với sản phẩm của 88OS, hãy hỏi trước khi rời khỏi thương hiệu. Với sản phẩm của riêng bạn, theme là nơi đúng để làm việc đó. Giấy phép không bao gồm tên và logo 88OS.
