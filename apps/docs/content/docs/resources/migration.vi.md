<!-- en: 79edc080 -->
Các gói đang ở phiên bản 0.x. Một bản minor, như từ 0.3 lên 0.4, có thể đổi thứ bạn đang dùng. Bản patch thì không.

## Chuyển sang phiên bản mới

1. Đọc [nhật ký thay đổi](/changelog) kể từ phiên bản của bạn.
2. Cập nhật hai gói cùng lúc. Chúng luôn cùng phiên bản:

```sh
npm install @88os/core@latest
npm install -D @88os/cli@latest
```

3. Chạy `npx @88os/cli check`. Phiên bản mới có thể tìm ra nhiều hơn bản cũ.
4. Xem các trang của bạn ở theme mà bạn dùng.

Màn hình bạn đã chép thì không đổi. Nếu nó dùng thứ đã đổi, phần kiểm tra kiểu của dự án sẽ báo.

## Từ 0.3

Phiên bản sau 0.3.2 có giao diện mới, theme sáng và Thư viện xếp theo loại. Không thành phần, prop hay biến nào bị đổi tên hoặc bỏ đi: code của bạn vẫn chạy, và trang của bạn trông khác đi.

- **Phông chữ.** Tiêu đề giờ dùng Inter. Hãy bỏ Plus Jakarta Sans khỏi layout: `--font-jakarta` không còn được đọc. Muốn giữ một phông khác cho tiêu đề, hãy đặt `--os-font-display`.
- **Khối xám.** `--os-surface` giờ là nền của thẻ, gần như cùng màu với trang. Khối xám của riêng bạn dùng `--os-tile`.
- **Góc bo.** Nút, huy hiệu và tag bo tròn hai đầu, lấy từ `--os-radius-full`. Hộp thoại dùng `--os-radius-lg`: theme nào đặt `--os-radius` thì đặt cả biến đó.
- **Bóng.** Thẻ và popup có bóng nhẹ thay cho viền. Theme phẳng đặt `--os-shadow-card` và `--os-shadow-overlay` thành `0 0 0 1px var(--os-border)`.
- **Màu nhấn.** Nút chính và thứ đang được chọn dùng `--os-accent`, biến này theo `--os-text` trên `:root`. Phần nào của trang đổi `--os-text` thì đặt cả `--os-accent`. [Tạo theme](/docs/theming/custom-themes#choose-an-accent) chỉ cách chọn màu.
- **Hạt.** Năm giá trị của `mode` chạy như trước, với màu nhấn. `shape` là mới.
- **Kiểm tra.** `88os check` chấp nhận góc bo tròn hai đầu và góc bo lớn hơn, và cảnh báo về Plus Jakarta Sans.
- **Theme.** `data-theme="light"` giờ chuyển trang sang sáng. Nếu dự án của bạn đã dùng thuộc tính này cho việc khác và không đặt màu `--os-*` nào, hãy đổi tên thuộc tính của bạn.
- **Lỗi.** Báo lỗi và hành động phá hủy dùng `--os-danger`. Biến này theo `--os-priority-p0` trên `:root`. Phần nào của trang đổi `--os-priority-p0` thì giờ đặt cả `--os-danger`.
- **Danh sách dạng dữ liệu.** Trong `88os list --json`, `kind` giờ là `primitive`, `component`, `motion`, `illustration` hoặc `screen`, không còn là `component` hoặc `template`. Script nào từng tìm template thì giờ tìm `"delivery": "copy"`.
- **Màn hình.** Màn hình chép bằng dòng lệnh mới cần `@88os/core` mới. Màn hình bạn đã chép từ trước vẫn chạy với nó, và nhận màu cùng góc bo mới.

## Địa chỉ của trang web này

Trang của thành phần và mẫu giờ nằm trong [Thư viện](/library), và tài liệu được chia nhóm. Địa chỉ cũ vẫn dùng được và dẫn sang địa chỉ mới.
