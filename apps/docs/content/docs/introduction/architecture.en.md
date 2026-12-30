The system has four layers. Each one uses only the layers above it in this list.

1. **Tokens**: named values such as `--os-bg`, in a dark and a light theme.
2. **Primitives**: basic controls and containers, such as a button or a dialog. They fit any product.
3. **Components**: parts made for work with agents and tasks, such as an approval.
4. **Screens**: whole pages, built from the first three.

Primitives and components are imported from the package, and stay in it. Screens are copied into your project, and are yours to change. The motion parts and the illustrations of the Library are in the same two forms: a part from the package, or a file to copy.

## Packages

```text Repository
packages/tokens  the source of the --os-* variables
packages/core    @88os/core: the components
packages/cli     @88os/cli: the command line, the MCP server and the screens
apps/docs        this site
```

`@88os/core` is written in [StyleX](https://stylexjs.com), on top of [Base UI](https://base-ui.com) where a control needs keyboard behaviour. Your project needs neither: the package ships compiled CSS.

## One source

Each component has a file with its description, props, rules, accessibility notes and examples. From these files come its page in the Library, its part of `DESIGN.md` and the answer of `88os docs`. The examples are compiled, so an example that no longer works fails the build.

The rules of the brand are in one text. It gives the pages under Foundations on this site, the first part of `DESIGN.md` and the sections of the command line.

## How the styles are layered

All styles of the package are in CSS layers, in this order. A later layer wins.

| Layer | What is in it |
|---|---|
| `theme` | The default values of the variables |
| `base` | Your reset, or the one of Tailwind |
| `components` | The page styles of `base.css`, then the components |
| `utilities` | Your utility classes |

CSS outside every layer wins over all of them. So one class of yours is enough to change the margin of a component, and an old stylesheet needs a layer of its own: see [Styling](/docs/customization/styling).

## Docs and Library

The Library holds what belongs to one item: its preview, code, props, rules and accessibility. The docs hold what is true for many. When a page here talks about an item, it links to it.
