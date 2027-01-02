Most of the time you style around the components: the layout of the page is yours. To change a component itself, prefer a prop, then a variable, then a class.

## Layout

There are no layout components. Use CSS with the spacing variables, as every screen of the Library does. [Spacing](/docs/foundations/spacing) has the page widths and the grid.

## A class on a component

Every component takes `className` and `style`, and they go to its outer element:

```tsx
<Button className="send">Send</Button>
```

```css
.send {
  justify-self: end;
}
```

It always wins, because the styles of the package are in CSS layers and yours are not. You never need `!important`.

Use it for the place and the width of a component. For its colours and corners use the variables, so that it still follows the theme. Do not select what is inside a component: its class names and its elements can change in any version.

## Tailwind

The layers have the same order as in Tailwind 4, so a utility class wins over a component and the reset loses:

```tsx
<Card className="mt-6 max-w-md">…</Card>
```

The palette of Tailwind is not part of the system. Write a colour as `text-(--os-muted)`, not as `text-gray-500`: `88os check` reports the second.

## StyleX

A project with StyleX passes the result of `stylex.props`. Its styles win when they are in a later layer than `components`, or in none:

```tsx
<Button {...stylex.props(styles.send)}>Send</Button>
```

## Old CSS

A stylesheet outside every layer wins over the components, also with a selector as weak as `button`. Load it in a layer:

```css
@import "legacy.css" layer(base);
```
