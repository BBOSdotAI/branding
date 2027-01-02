A form asks for what the system cannot know, and nothing else. Each field says what it wants before the person types, and what to fix after they press Save. The form above works: send it empty, then fix it.

## Choose the control

| The answer is | Use |
|---|---|
| One line of text, an email, a number | [`Input`](/library/primitive/input) with the right `type` |
| More than one line, such as a reason | [`Textarea`](/library/primitive/textarea) |
| One of a few things to compare | [`Radio`](/library/primitive/radio) in a [`Fieldset`](/library/primitive/fieldset) |
| One from a list too long for radio buttons | [`Select`](/library/primitive/select) |
| One or several of very many | [`Combobox`](/library/primitive/combobox) |
| Yes or no, sent with Save | [`Checkbox`](/library/primitive/checkbox) |
| Yes or no, and it counts at once | [`Switch`](/library/primitive/switch), outside the form |

Set `type` and `autoComplete` on an `Input`, so a phone shows the right keyboard and fills what it knows.

## Put the words in the field

`label`, `hint` and `error` are props of every field. The field links them, so a screen reader says them together.

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the result here." error={errors.email} />
```

- The label is always visible. A placeholder is gone once the person types.
- The hint helps before the mistake: a format, a limit, why you ask.
- The error says what is wrong and how to fix it: "Use day/month/year, for example 28/02/2026."

## Check when the person saves

Check all fields together on submit, show every error, and move the focus to the first one. Put `noValidate` on the form, or the browser shows its own message before yours.

```tsx
const wrong = check(values)
setErrors(wrong)
const first = Object.keys(wrong)[0]
if (first) return (form.elements.namedItem(first) as HTMLElement).focus()
```

When a field with an error changes, take its error away. The server checks everything again: a page can be changed by hand.

## While it saves, and after

1. The button takes `loading`. It keeps the focus and ignores a second click, so do not disable it.
2. When the server accepts, say so in words. A [toast](/library/primitive/toaster) is enough when the person stays on the page.
3. When the server refuses one field, show the message as the `error` of that field.
4. When the request fails, keep every value, and say what happened in a `role="alert"` above the button. A toast goes away by itself, so it is not for an error.

## Layout

- One column. A person reads down, and the same form works on a phone.
- One primary button at the end, and it starts with a verb: "Create task", not "OK".
- Group what belongs together in a `Fieldset` with a `legend`.
- To lock a whole group, pass `disabled` to its `Fieldset`, after you have read the values: a disabled control is not sent.

For a whole page, start from [Settings form](/library/screen/settings-form) or [Login](/library/screen/login).
