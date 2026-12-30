import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Table',
  kind: 'primitive',
  group: 'data',
  status: 'stable',
  delivery: 'package',
  description: 'Compares many columns. A wide table scrolls inside its own frame.',
  keywords: 'data grid',
  related: ['primitive/dense-list', 'screen/run-history'],
  props: {
    label: { type: 'string', description: 'Names the frame for screen readers, so it is required.' },
    columns: { type: '{ key, header, numeric?, wrap?, mono? }[]', description: 'The columns in order. numeric aligns right, wrap lets long text break, mono is for ids and codes.' },
    rows: { type: '{ id, cells }[]', description: 'Each row has an id of its own, and its cells under the keys of the columns.' },
    empty: { type: 'ReactNode', default: "'No data'", description: 'Your own words when there are no rows.' },
    pinFirst: { type: 'boolean', description: 'The first column stays while the others scroll sideways. For a table wider than a phone.' },
  },
  guidelines: {
    do: { numbers: 'Mark a column of numbers as numeric, so that its digits line up.', first: 'Put the column that names the row first, and keep it short when you pin it.' },
    dont: { phone: 'Do not use a table for a short list of things to open on a phone: use a DenseList.', surface: 'Do not pin a column of a table on a surface card: the pinned rows have the page background, --os-bg.' },
  },
  a11y: {
    keyboard: 'The frame can be focused, and the arrow keys scroll it.',
    headers: 'Each column has a header, which a screen reader says with its cells.',
    pinned: 'What gets the focus under a pinned column is scrolled out from under it.',
  },
  examples: {
    tasks: {
      title: 'Tasks',
      code: '<Table label="Tasks" columns={[{ key: \'id\', header: \'ID\', mono: true }, { key: \'title\', header: \'Title\', wrap: true }, { key: \'status\', header: \'Status\' }, { key: \'hours\', header: \'Hours\', numeric: true }]} rows={[{ id: \'31\', cells: { id: \'TASK-031\', title: \'MCP Sync Server\', status: <StatusBadge status="progress" />, hours: \'12.5\' } }]} />',
    },
  },
} satisfies ComponentDoc
