---
'@88os/core': minor
'@88os/cli': minor
---

- **Button**: `done` shows a tick, which the mark of `loading` turns into, and the words glide aside instead of jumping. `shortcut` shows a key. `variant="danger-solid"` is for the last yes to a deletion; ButtonLink has it too. While `loading`, a button keeps the colours of its variant.
- **ButtonGroup** (new, experimental): buttons joined into one, with a patch that slides under the pointer. With a `Menu` in it, it is a split button.
- **Input**: `status` says that a value is being checked or is right, also to a screen reader. `clearable` adds a button that empties the field. Pass `status` from the first render, as `undefined` while there is nothing to say.
- **Select**: with `options`, it draws its own list with groups, descriptions, facts, icons and rows that are off. Its `ref` is then the button. With `<option>` elements it stays the select of the browser, and nothing changes.
- **Dialog**: `meta` is a line over the title, `hints` lists the keys that work. The buttons are in a foot that stays in view, on the right, so the main one comes last: change their order in `actions`. Up to 560px wide it is a sheet at the bottom. Its title and its text are smaller, as in the rest of a tool.
- The text of a field starts 4px further left, and in `precision` a field has a very faint line at rest.
- The kanban-board and settings-form screens follow the new order of the buttons.
