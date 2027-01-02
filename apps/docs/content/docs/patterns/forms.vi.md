<!-- en: 31ece9ea -->
Biểu mẫu chỉ hỏi những gì hệ thống không thể tự biết. Mỗi ô nói nó cần gì trước khi người dùng gõ, và cần sửa gì sau khi họ bấm Lưu. Biểu mẫu ở trên chạy thật: hãy gửi khi còn trống, rồi sửa lại.

## Chọn điều khiển

| Câu trả lời là | Dùng |
|---|---|
| Một dòng chữ, một email, một con số | [`Input`](/library/primitive/input) với đúng `type` |
| Nhiều hơn một dòng, như một lý do | [`Textarea`](/library/primitive/textarea) |
| Một trong vài thứ cần so sánh | [`Radio`](/library/primitive/radio) trong một [`Fieldset`](/library/primitive/fieldset) |
| Một mục trong danh sách quá dài cho nút radio | [`Select`](/library/primitive/select) |
| Một hoặc nhiều mục trong rất nhiều mục | [`Combobox`](/library/primitive/combobox) |
| Có hoặc không, gửi khi bấm Lưu | [`Checkbox`](/library/primitive/checkbox) |
| Có hoặc không, và có hiệu lực ngay | [`Switch`](/library/primitive/switch), đặt ngoài biểu mẫu |

Đặt `type` và `autoComplete` cho `Input`, để điện thoại hiện đúng bàn phím và tự điền những gì nó biết.

## Đặt chữ vào đúng ô

`label`, `hint` và `error` là prop của mọi ô. Ô nối chúng lại, nên trình đọc màn hình đọc chúng cùng nhau.

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the result here." error={errors.email} />
```

- Nhãn luôn hiện ra. Placeholder biến mất khi người dùng bắt đầu gõ.
- Gợi ý giúp trước khi có lỗi: định dạng, giới hạn, lý do bạn hỏi.
- Báo lỗi nói sai ở đâu và sửa thế nào: “Dùng ngày/tháng/năm, ví dụ 28/02/2026.”

## Kiểm tra khi người dùng lưu

Kiểm tra mọi ô cùng lúc khi gửi, hiện tất cả lỗi, và chuyển focus tới ô lỗi đầu tiên. Đặt `noValidate` trên form, nếu không trình duyệt sẽ hiện câu của nó trước câu của bạn.

```tsx
const wrong = check(values)
setErrors(wrong)
const first = Object.keys(wrong)[0]
if (first) return (form.elements.namedItem(first) as HTMLElement).focus()
```

Khi ô đang báo lỗi được sửa, hãy bỏ lỗi của nó. Máy chủ kiểm tra lại tất cả: trang có thể bị sửa bằng tay.

## Trong lúc lưu và sau đó

1. Nút nhận `loading`. Nó giữ focus và bỏ qua lần bấm thứ hai, nên đừng tắt nút.
2. Khi máy chủ chấp nhận, hãy nói bằng chữ. Một [thông báo nhanh](/library/primitive/toaster) là đủ khi người dùng vẫn ở lại trang.
3. Khi máy chủ từ chối một ô, hiện câu trả lời đó qua `error` của chính ô ấy.
4. Khi yêu cầu không gửi được, giữ nguyên mọi giá trị, và nói điều gì đã xảy ra trong một `role="alert"` phía trên nút. Thông báo nhanh tự biến mất, nên không dùng cho lỗi.

## Bố cục

- Một cột. Người ta đọc từ trên xuống, và cùng biểu mẫu đó dùng được trên điện thoại.
- Một nút chính ở cuối, bắt đầu bằng động từ: “Tạo công việc”, không phải “OK”.
- Gom những gì thuộc về nhau vào một `Fieldset` có `legend`.
- Muốn khóa cả nhóm, truyền `disabled` cho `Fieldset` của nó sau khi đã đọc các giá trị: điều khiển bị tắt thì không được gửi đi.

Muốn có cả trang, hãy bắt đầu từ [Biểu mẫu cài đặt](/library/screen/settings-form) hoặc [Đăng nhập](/library/screen/login).
