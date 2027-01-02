A person opens a list to find one thing or to compare several. Filters stand above it, the name of each row comes first, and nothing is hidden without a word about it. Filter the table above until it is empty, then clear it.

## Table, list or board

| The person wants to | Use |
|---|---|
| Compare many values side by side | [`Table`](/library/primitive/table) |
| Open one thing, also on a phone | [`DenseList`](/library/component/dense-list) |
| See where each task stands | [`KanbanBoard`](/library/component/kanban-board) |
| Follow the steps of one run | [`RunTimeline`](/library/component/run-timeline) |

## Columns

- The column that names the row comes first.
- `numeric` aligns numbers to the right, so that their digits line up. Money is numeric too, and carries its currency.
- `mono` is for ids and codes. `wrap` lets a long text break.
- A status is a [StatusBadge](/library/component/badge): a dot and a word, never a colour alone.
- To open a row, make its name a link. A whole row that reacts to a click cannot be reached with the keyboard.

```tsx
<Table label="Tasks" pinFirst columns={[{ key: 'title', header: 'Title' }, { key: 'hours', header: 'Hours', numeric: true }]} rows={rows} />
```

## Filters and sorting

`Table` shows the rows in the order that you give it. Filter and sort them before, in your code or on the server.

1. Put the filters in `filters` of the [PageHeader](/library/component/page-header). Each has a visible label.
2. Say how many rows are left in a `role="status"`, so that a screen reader hears the change.
3. After a filter changes, go back to the first page.
4. Keep the filters, the order and the page in the address, so that Back and a shared link work.

## When nothing matches

Keep the filters and the header of the table. Pass what happened and one way out to `empty`:

```tsx
<Table label="Tasks" columns={columns} rows={[]} empty={<>No task matches. <Button size="sm" onClick={clear}>Clear filters</Button></>} />
```

A list that has no rows at all is a different state: see [Empty, loading and error](/docs/patterns/empty-loading-and-error).

## On a phone

- A wide table scrolls inside its own frame. The page does not.
- `pinFirst` keeps the first column in view. Use it on the page background, not on a card: the pinned cells have the colour of the page.
- For a short list of things to open, show a `DenseList` in place of the table.

## Long lists

[Pagination](/library/primitive/pagination) goes under the list, and is left out when everything fits on one page. Its page starts from 1. Ask the server for one page at a time when there are more rows than a person reads.
