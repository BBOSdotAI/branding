// What ChatComposer has around its text: the files and the permissions.
import * as stylex from '@stylexjs/stylex'
import { useRef } from 'react'
import { Button } from '../button/button.tsx'
import { cardStyles } from '../card-styles.ts'
import { Checkbox } from '../checkbox/checkbox.tsx'
import { Popover, type PopoverProps } from '../popover/popover.tsx'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  files: { boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', gap: size['--os-space-2'], margin: 0, padding: 0, listStyleType: 'none' },
  file: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: size['--os-space-2'],
    maxWidth: '100%',
    paddingInlineStart: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface-raised'],
    fontSize: type['--os-size-ui'],
  },
  name: { boxSizing: 'border-box', minWidth: 0, overflowWrap: 'anywhere' },
})

const cross = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>

export function AttachedFiles({ files, label, remove, locked, onRemove }: { files: File[]; label: string; remove: string; locked: boolean; onRemove: (file: File) => void }) {
  if (!files.length) return null
  return (
    <ul role="list" aria-label={label} {...stylex.props(styles.files)}>
      {files.map((file, index) => (
        <li key={`${index} ${file.name}`} {...stylex.props(styles.file)}>
          <span {...stylex.props(styles.name)}>{file.name}</span>
          <Button variant="ghost" iconOnly aria-label={`${remove} ${file.name}`} aria-disabled={locked || undefined} onClick={() => { if (!locked) onRemove(file) }}>{cross}</Button>
        </li>
      ))}
    </ul>
  )
}

export function AttachButton({ label, accept, locked, onFiles }: { label: string; accept?: string; locked: boolean; onFiles: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        accept={accept}
        onChange={(event) => {
          onFiles([...event.target.files ?? []])
          event.target.value = '' // or the same file cannot be chosen again after it was removed
        }}
      />
      <Button aria-disabled={locked || undefined} onClick={() => { if (!locked) input.current!.click() }}>{label}</Button>
    </>
  )
}

export type Permission = { value: string; label: string }

type PermissionsProps = {
  permissions: Permission[]
  granted: string[]
  text: { permissions: string; permissionsHint: string; noPermission: string }
  container: PopoverProps['container']
  onChange: (granted: string[]) => void
}

/** What the agent may do stands beside the button, so nobody sends a task without seeing it. */
export function Permissions({ permissions, granted, text, container, onChange }: PermissionsProps) {
  const names = permissions.filter(({ value }) => granted.includes(value)).map(({ label }) => label)
  return (
    <div {...stylex.props(cardStyles.row)}>
      <Popover title={text.permissions} description={text.permissionsHint} trigger={<Button>{text.permissions}</Button>} container={container}>
        {permissions.map(({ value, label }) => (
          <Checkbox
            key={value}
            label={label}
            checked={granted.includes(value)}
            onChange={(event) => onChange(event.target.checked ? [...granted, value] : granted.filter((other) => other !== value))}
          />
        ))}
      </Popover>
      <p {...stylex.props(cardStyles.muted)}>{names.join(', ') || text.noPermission}</p>
    </div>
  )
}
