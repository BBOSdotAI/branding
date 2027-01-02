<!-- en: 31ece9ea -->
表单只询问系统无法自己知道的内容。每个字段在用户输入之前说明需要什么，在点击“保存”之后说明要改什么。上面的表单可以真正操作：先空着提交，再逐项修正。

## 选择控件

| 答案是 | 使用 |
|---|---|
| 一行文字、一个邮箱、一个数字 | [`Input`](/library/primitive/input)，并设置正确的 `type` |
| 不止一行，例如一条理由 | [`Textarea`](/library/primitive/textarea) |
| 从少数几项中比较后选一项 | 放在 [`Fieldset`](/library/primitive/fieldset) 中的 [`Radio`](/library/primitive/radio) |
| 从列表中选一项，而列表对单选按钮来说太长 | [`Select`](/library/primitive/select) |
| 从非常多的选项中选一项或几项 | [`Combobox`](/library/primitive/combobox) |
| 是或否，随“保存”一起提交 | [`Checkbox`](/library/primitive/checkbox) |
| 是或否，并且立即生效 | [`Switch`](/library/primitive/switch)，放在表单之外 |

给 `Input` 设置 `type` 和 `autoComplete`，手机就会显示合适的键盘，并自动填入已知的内容。

## 把文字放进字段

每个字段都有 `label`、`hint` 和 `error` 这几个 props。字段会把它们关联起来，屏幕阅读器会一起读出。

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the result here." error={errors.email} />
```

- 标签始终可见。用户一开始输入，占位文字就消失了。
- 帮助文字在出错之前起作用：格式、限制，或询问的原因。
- 错误信息说明哪里不对、如何修改：“请使用日/月/年，例如 28/02/2026。”

## 在保存时检查

提交时一次检查所有字段，显示每一个错误，并把焦点移到第一个错误上。在 form 上设置 `noValidate`，否则浏览器会抢先显示它自己的提示。

```tsx
const wrong = check(values)
setErrors(wrong)
const first = Object.keys(wrong)[0]
if (first) return (form.elements.namedItem(first) as HTMLElement).focus()
```

有错误的字段被修改后，就去掉它的错误。服务器会重新检查所有内容：页面可能被手工改动。

## 保存期间和保存之后

1. 按钮使用 `loading`。它会保留焦点并忽略第二次点击，所以不要禁用它。
2. 服务器接受后，用文字说明。如果用户留在当前页面，一条[轻提示](/library/primitive/toaster)就够了。
3. 服务器拒绝某个字段时，把信息作为该字段的 `error` 显示。
4. 请求失败时，保留所有已填的值，并在按钮上方用 `role="alert"` 说明发生了什么。轻提示会自动消失，所以不能用来显示错误。

## 布局

- 只用一列。人们从上往下读，同一个表单在手机上也能用。
- 末尾放一个主按钮，文字以动词开头：“创建任务”，而不是“OK”。
- 把相关的内容放进带 `legend` 的 `Fieldset`。
- 要锁定整组控件，请在读取值之后给它的 `Fieldset` 传入 `disabled`：被禁用的控件不会被提交。

需要完整页面时，可以从[设置表单](/library/screen/settings-form)或[登录](/library/screen/login)开始。
