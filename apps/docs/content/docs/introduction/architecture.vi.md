<!-- en: 1754747f -->
Hệ thống có bốn tầng. Mỗi tầng chỉ dùng các tầng đứng trước nó trong danh sách này.

1. **Token**: các giá trị có tên như `--os-bg`, cho theme tối và theme sáng.
2. **Phần tử cơ bản**: các điều khiển và khung chứa đơn giản, như nút hay hộp thoại. Chúng hợp với mọi sản phẩm.
3. **Thành phần**: những phần làm riêng cho việc với agent và công việc, như thẻ duyệt.
4. **Màn hình**: cả trang, dựng từ ba tầng trên.

Phần tử cơ bản và thành phần được import từ gói, và nằm lại trong gói. Màn hình được chép vào dự án, và là của bạn để sửa. Phần chuyển động và minh họa trong Thư viện cũng có hai dạng đó: một phần của gói, hoặc một file để chép.

## Các gói

```text Kho mã
packages/tokens  nguồn của các biến --os-*
packages/core    @88os/core: các thành phần
packages/cli     @88os/cli: dòng lệnh, máy chủ MCP và các màn hình
apps/docs        trang web này
```

`@88os/core` viết bằng [StyleX](https://stylexjs.com), trên nền [Base UI](https://base-ui.com) ở những điều khiển cần hành vi bàn phím. Dự án của bạn không cần cài hai thứ này: gói phát hành sẵn CSS đã biên dịch.

## Một nguồn duy nhất

Mỗi thành phần có một file chứa mô tả, props, luật sử dụng, ghi chú về khả năng tiếp cận và ví dụ. Từ các file đó sinh ra trang của nó trong Thư viện, phần của nó trong `DESIGN.md` và câu trả lời của `88os docs`. Ví dụ được biên dịch, nên ví dụ nào không còn chạy sẽ làm hỏng bản build.

Luật thương hiệu nằm trong một văn bản. Nó tạo ra các trang ở nhóm Nền tảng, phần đầu của `DESIGN.md` và các mục của dòng lệnh.

## Các lớp kiểu dáng

Mọi kiểu dáng của gói nằm trong CSS layer, theo thứ tự này. Layer sau thắng layer trước.

| Layer | Chứa gì |
|---|---|
| `theme` | Giá trị mặc định của các biến |
| `base` | Phần reset của bạn, hoặc của Tailwind |
| `components` | Kiểu dáng trang của `base.css`, rồi đến các thành phần |
| `utilities` | Các class tiện ích của bạn |

CSS nằm ngoài mọi layer thắng tất cả. Vì vậy chỉ một class của bạn là đủ để đổi lề của một thành phần, còn stylesheet cũ thì cần được đặt vào layer riêng: xem [Kiểu dáng](/docs/customization/styling).

## Tài liệu và Thư viện

Thư viện giữ những gì thuộc về một mục: bản xem trước, mã, props, luật sử dụng và khả năng tiếp cận. Tài liệu giữ những gì đúng cho nhiều mục. Khi một trang ở đây nhắc đến một mục, nó dẫn link sang mục đó.
