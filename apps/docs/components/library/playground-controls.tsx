import { Select, Switch } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import type { Control, Value } from '@/lib/playground-code'

const styles = stylex.create({
  panel: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
    alignContent: 'start',
    gap: 'var(--os-space-4)',
    minWidth: 0,
    padding: 'var(--os-space-4)',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
  },
  knob: { display: 'grid', alignContent: 'start', justifyItems: 'start', gap: 'var(--os-space-2)', minWidth: 0 },
  name: { color: 'var(--os-muted)', fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-small)' },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-1)' },
  chip: {
    minHeight: { default: '28px', '@media (pointer: coarse)': 'var(--os-touch)' },
    margin: 0,
    paddingBlock: 0,
    paddingInline: '10px',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'transparent', '@media (forced-colors: active)': { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    borderRadius: 'var(--os-radius-sm)',
    backgroundColor: { default: 'var(--os-surface-raised)', '[aria-pressed="true"]': 'var(--os-accent)' },
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-pressed="true"]': 'var(--os-on-accent)' },
    fontFamily: 'var(--os-font-mono)',
    fontSize: 'var(--os-size-small)',
    lineHeight: 1.5,
    cursor: 'pointer',
    transitionProperty: 'background-color, color',
    transitionDuration: { default: 'var(--os-duration-fast)', '@media (prefers-reduced-motion: reduce)': '0s' },
  },
  select: { width: '100%' },
})

/** More choices than this are a list. */
const CHIPS = 5

type Props = { controls: Control[], values: Record<string, Value>, onChange: (name: string, value: Value) => void }

/** Every prop that the reader can change, by its name in the code. */
export function PlaygroundControls({ controls, values, onChange }: Props) {
  const t = useTranslations('library.page')
  return (
    <div role="group" aria-label={t('controls')} {...stylex.props(styles.panel)}>
      {controls.map(({ name, options, standard }) => {
        const label = <span lang="en" {...stylex.props(styles.name)}>{name}</span>
        if (!options) return <Switch key={name} label={label} checked={values[name] === true} onChange={(event) => onChange(name, event.target.checked)} />
        if (standard !== undefined && options.length <= CHIPS) {
          return (
            <div key={name} role="group" aria-label={name} {...stylex.props(styles.knob)}>
              {label}
              <div lang="en" {...stylex.props(styles.chips)}>
                {options.map((option) => <button key={option} type="button" aria-pressed={(values[name] ?? standard) === option} onClick={() => onChange(name, option)} {...stylex.props(styles.chip)}>{option}</button>)}
              </div>
            </div>
          )
        }
        return (
          <Select key={name} label={label} value={String(values[name] ?? '')} onChange={(event) => onChange(name, event.target.value || undefined)} {...stylex.props(styles.select)}>
            {standard === undefined && <option value="">{t('notSet')}</option>}
            {options.map((option) => <option key={option} lang="en">{option}</option>)}
          </Select>
        )
      })}
    </div>
  )
}
