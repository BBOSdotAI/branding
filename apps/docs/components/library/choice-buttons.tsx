import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'

const styles = stylex.create({
  group: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-1)' },
})

/** One choice of a few, as buttons in a row. */
export function ChoiceButtons<Value extends string>({ label, options, value, onChange }: { label: string, options: { value: Value, label: string }[], value: Value, onChange: (value: Value) => void }) {
  return (
    <div role="group" aria-label={label} {...stylex.props(styles.group)}>
      {options.map((option) => (
        <Button key={option.value} variant={option.value === value ? 'secondary' : 'ghost'} aria-pressed={option.value === value} onClick={() => onChange(option.value)}>{option.label}</Button>
      ))}
    </div>
  )
}
