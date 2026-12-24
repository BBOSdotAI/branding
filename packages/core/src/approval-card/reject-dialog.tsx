import * as stylex from '@stylexjs/stylex'
import type { FormEvent, ReactElement, RefObject } from 'react'
import { Button } from '../button/button.tsx'
import { Dialog, DialogClose, type DialogProps } from '../dialog/dialog.tsx'
import { Textarea } from '../textarea/textarea.tsx'
import { size } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  form: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-4'], margin: 0 },
  row: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: size['--os-space-2'] },
})

type RejectDialogProps = Pick<DialogProps, 'open' | 'onOpenChange' | 'container'> & {
  trigger: ReactElement
  text: { reason: string, rejectTitle: string, rejectHint: string, cancel: string }
  /** What the person typed: the dialog unmounts its content when closed. */
  draft: RefObject<string>
  onReason: (reason: string) => void
}

export function RejectDialog({ text, draft, onReason, ...dialog }: RejectDialogProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.stopPropagation() // React passes the submit on through the portal, to a form around the card
    const field = event.currentTarget.elements.namedItem('reason') as HTMLTextAreaElement
    field.value = field.value.trim() // "required" accepts spaces
    if (event.currentTarget.reportValidity()) onReason(field.value)
  }

  return (
    <Dialog {...dialog} title={text.rejectTitle} description={text.rejectHint}>
      <form {...stylex.props(styles.form)} onSubmit={submit}>
        <Textarea label={text.reason} name="reason" required defaultValue={draft.current} onChange={(event) => { draft.current = event.target.value }} />
        <div {...stylex.props(styles.row)}>
          <Button type="submit" variant="primary">{text.rejectTitle}</Button>
          <DialogClose render={<Button variant="ghost" />}>{text.cancel}</DialogClose>
        </div>
      </form>
    </Dialog>
  )
}
