[Primitives](/library/primitive) are the basic controls and containers: buttons, fields, tables, dialogs and what goes around them. They know nothing about agents or tasks, so they fit any product.

Each page in the Library has the props, the rules and the accessibility notes of one item. What they share is here.

## Native first

A primitive takes every prop of the element that it draws. A `Button` takes what a `<button>` takes, and an `Input` takes what an `<input>` takes, `ref` included. Only what the package adds is listed under its props.

```tsx
<Button type="submit" form="invoice" disabled={!ready}>Send invoice</Button>
```

## Fields

A field brings its label, its help and its error together, and links them for a screen reader:

```tsx
<Input label="Work email" type="email" autoComplete="email" hint="We send the code here." error={error} />
```

- `label` is always visible. A placeholder is not a label.
- `className`, `style` and `hidden` go to the element around the control. `ref` and all other props go to the control.
- For a control that the package does not have, use [Field](/library/primitive/field) around it.

## Links and buttons

A button does something on the page. A link goes somewhere. `ButtonLink` is a link that looks like a button, and takes the link of your router in `render`:

```tsx
<ButtonLink render={<Link href="/tasks" />}>View tasks</ButtonLink>
```

## Server Components

Every item can be drawn from a Server Component. What needs the browser says so itself. A function as a prop, such as `onClick`, needs a Client Component of your own.

## Words

The few words that an item writes by itself are English. Its page names the prop that replaces them: `labels`, a prop that ends with `Label`, or the children.
