<!-- en: 7390909d -->
[Phần tử cơ bản](/library/primitive) là các điều khiển và khung chứa đơn giản: nút, ô nhập, bảng, hộp thoại và những gì đi quanh chúng. Chúng không biết gì về agent hay công việc, nên hợp với mọi sản phẩm.

Mỗi trang trong Thư viện có props, luật sử dụng và ghi chú về khả năng tiếp cận của một mục. Những gì chúng có chung thì nằm ở đây.

## Giữ hành vi gốc

Phần tử cơ bản nhận mọi prop của phần tử HTML mà nó vẽ ra. `Button` nhận những gì `<button>` nhận, `Input` nhận những gì `<input>` nhận, kể cả `ref`. Phần props chỉ liệt kê những gì gói thêm vào.

```tsx
<Button type="submit" form="invoice" disabled={!ready}>Send invoice</Button>
```

## Ô nhập

Ô nhập gồm sẵn nhãn, lời giúp và báo lỗi, và nối chúng lại cho trình đọc màn hình:

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the code here." error={error} />
```

- `label` luôn hiện ra. Placeholder không phải là nhãn.
- `className`, `style` và `hidden` vào phần tử bao quanh điều khiển. `ref` và mọi prop khác vào chính điều khiển.
- Với điều khiển mà gói không có, bọc nó bằng [Field](/library/primitive/field).

## Liên kết và nút

Nút làm một việc trên trang. Liên kết đưa đến nơi khác. `ButtonLink` là liên kết trông như nút, và nhận link của router qua `render`:

```tsx
<ButtonLink render={<Link href="/tasks" />}>View tasks</ButtonLink>
```

## Server Component

Mục nào cũng vẽ được từ Server Component. Phần nào cần trình duyệt thì tự khai báo. Prop là hàm, như `onClick`, thì cần một Client Component của bạn.

## Câu chữ

Vài chữ mà một mục tự viết là tiếng Anh. Trang của nó nêu tên prop để thay: `labels`, một prop kết thúc bằng `Label`, hoặc children.
