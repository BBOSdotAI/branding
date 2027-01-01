import * as stylex from '@stylexjs/stylex'

const HIGH_CONTRAST = '@media (forced-colors: active)'

const styles = stylex.create({
  chips: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
  chip: {
    minHeight: 'var(--os-control)',
    margin: 0,
    paddingBlock: 0,
    paddingInline: 'var(--os-space-4)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    // Forced colours take the fill away.
    borderColor: { default: 'transparent', [HIGH_CONTRAST]: { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    borderRadius: 'var(--os-radius-full)',
    backgroundColor: { default: 'var(--os-surface-raised)', '[aria-pressed="true"]': 'var(--os-accent)' },
    color: { default: 'var(--os-text)', '[aria-pressed="true"]': 'var(--os-on-accent)' },
    fontFamily: 'inherit',
    fontSize: 'var(--os-size-ui)',
    fontWeight: 500,
    lineHeight: 1.5,
    cursor: 'pointer',
  },
})

type TopicChipsProps = { label: string, options: { value: string, label: string }[], value: string, onChange: (value: string) => void }

/** One topic at a time. They wrap: on a phone every topic is still in sight. */
export function TopicChips({ label, options, value, onChange }: TopicChipsProps) {
  return (
    <div role="group" aria-label={label} {...stylex.props(styles.chips)}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)} {...stylex.props(styles.chip)}>{option.label}</button>
      ))}
    </div>
  )
}
