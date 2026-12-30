<!-- en: 3a5a7bde -->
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

Phiên bản sau 0.3.2 thêm theme sáng và xếp Thư viện theo loại.

- **Theme.** `data-theme="light"` giờ chuyển trang sang sáng. Nếu dự án của bạn đã dùng thuộc tính này cho việc khác và không đặt màu `--os-*` nào, hãy đổi tên thuộc tính của bạn.
- **Lỗi.** Báo lỗi và hành động phá hủy dùng `--os-danger`. Biến này theo `--os-priority-p0` trên `:root`. Phần nào của trang đổi `--os-priority-p0` thì giờ đặt cả `--os-danger`.
- **Danh sách dạng dữ liệu.** Trong `88os list --json`, `kind` giờ là `primitive`, `component`, `motion`, `illustration` hoặc `screen`, không còn là `component` hoặc `template`. Script nào từng tìm template thì giờ tìm `"delivery": "copy"`.
- **Màn hình.** Màn hình chép bằng dòng lệnh mới cần `@88os/core` mới.

## Địa chỉ của trang web này

Trang của thành phần và mẫu giờ nằm trong [Thư viện](/library), và tài liệu được chia nhóm. Địa chỉ cũ vẫn dùng được và dẫn sang địa chỉ mới.
