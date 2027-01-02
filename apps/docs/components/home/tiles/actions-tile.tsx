'use client'

import { Button, Dialog, DialogClose, StatusBadge, toast } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'

const styles = stylex.create({
  row: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'var(--os-space-2)', maxWidth: '320px' },
  badges: { maxWidth: '224px', marginTop: 'var(--os-space-6)' },
})

export function ActionsTile() {
  const [saving, setSaving] = useState(false)
  const [asked, setAsked] = useState(false)

  useEffect(() => {
    if (!saving) return
    const timer = setTimeout(() => {
      setSaving(false)
      toast({ title: 'Changes saved' })
    }, 1100)
    return () => clearTimeout(timer)
  }, [saving])

  return (
    <>
      <div data-parts {...stylex.props(styles.row)}>
        <Button variant="primary" loading={saving} onClick={() => setSaving(true)}>Save changes</Button>
        <Button onClick={() => toast({ title: 'Preview opened' })}>Preview</Button>
        <Button variant="ghost" onClick={() => toast({ title: 'Nothing changed' })}>Cancel</Button>
        <Dialog
          lang="en"
          open={asked}
          onOpenChange={setAsked}
          title="Delete this board?"
          description="The 6 tasks on it are deleted too."
          trigger={<Button variant="danger">Delete board</Button>}
          actions={
            <>
              <DialogClose render={<Button variant="ghost" />}>Keep it</DialogClose>
              <Button variant="danger-solid" onClick={() => { setAsked(false); toast({ title: 'Board deleted' }) }}>Delete board</Button>
            </>
          }
        />
      </div>
      <div data-parts {...stylex.props(styles.row, styles.badges)}>
        {(['done', 'progress', 'review', 'blocked'] as const).map((status) => <StatusBadge key={status} status={status} />)}
      </div>
    </>
  )
}
