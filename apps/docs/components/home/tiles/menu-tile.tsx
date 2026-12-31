'use client'

import { Button, Card, Menu, toast } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Copy, Ellipsis, Link2, Pencil, Trash2 } from 'lucide-react'

const FILES = ['January price list', 'Size guide', 'Homepage copy']
const DONE: Record<string, string> = { rename: 'Renamed', duplicate: 'Copy made', link: 'Link copied', delete: 'Deleted' }

const styles = stylex.create({
  card: { gap: 0, width: '100%', maxWidth: '304px', paddingBlock: 'var(--os-space-2)', paddingInlineEnd: 'var(--os-space-2)' },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-2)', minHeight: '48px', fontSize: 'var(--os-size-ui)' },
})

export function MenuTile() {
  return (
    <Card as="div" data-parts {...stylex.props(styles.card)}>
      {FILES.map((file) => (
        <div key={file} {...stylex.props(styles.row)}>
          {file}
          <Menu
            lang="en"
            align="end"
            trigger={<Button variant="ghost" iconOnly aria-label={`Actions for ${file}`}><Ellipsis size={20} aria-hidden /></Button>}
            onSelect={(id) => toast({ title: `${DONE[id]}: ${file}` })}
            groups={[
              {
                items: [
                  { id: 'rename', label: 'Rename', icon: <Pencil size={16} aria-hidden /> },
                  { id: 'duplicate', label: 'Duplicate', icon: <Copy size={16} aria-hidden /> },
                  { id: 'link', label: 'Copy link', icon: <Link2 size={16} aria-hidden /> },
                ],
              },
              { items: [{ id: 'delete', label: 'Delete', icon: <Trash2 size={16} aria-hidden />, danger: true }] },
            ]}
          />
        </div>
      ))}
    </Card>
  )
}
