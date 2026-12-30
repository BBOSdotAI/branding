<!-- en: 5772caf8 -->
Thành phần được import và nằm lại trong gói. Màn hình được chép vào dự án và là của bạn: bạn đổi câu chữ, dữ liệu và bố cục của nó.

## Chép một màn hình

Chọn một mục ở [Màn hình](/library/screen), nơi mỗi màn hình chạy thật và thử được ở cả hai theme và ở bề rộng của điện thoại. Rồi:

```sh
npx @88os/cli add agent-approval
```

Lệnh ghi hai file, `agent-approval.tsx` và `agent-approval.css`. Muốn xem trước, thêm `--print`. Muốn chọn thư mục, ghi nó sau tên màn hình:

```sh
npx @88os/cli add agent-approval src/screens
```

File đã có thì không bao giờ bị ghi đè.

## Biến nó thành của bạn

1. Thay dữ liệu mẫu. Màn hình có số liệu mẫu ghi "Example data" trên trang: bỏ dòng đó cùng lúc với số liệu.
2. Thay hàm đóng vai máy chủ, nếu có.
3. Đổi câu chữ. Chúng nằm chung trong `english` ở đầu file. Muốn dùng ngôn ngữ khác, truyền cùng các khóa đó qua `text`.
4. Bỏ những gì không cần. Màn hình chỉ dùng `@88os/core` và file CSS của nó.

## Đặt vào layout

Màn hình có thanh trên cùng riêng để đứng một mình được. Khi ứng dụng của bạn đã có thanh đó, hãy bỏ `TopBar` khỏi bản chép. Mỗi trang giữ một `h1` và một `main`.

## Cập nhật

Bản chép không đổi khi gói đổi. Các thành phần bên trong thì có, vì chúng được import. Muốn biết phiên bản mới của màn hình trông thế nào, in ra và so sánh:

```sh
npx @88os/cli add agent-approval --print
```

## Khối

Thư viện cũng có chỗ cho khối, là các phần của một trang, và cho mẫu ứng dụng, là cả một ứng dụng. Hiện chưa có mục nào được phát hành.
