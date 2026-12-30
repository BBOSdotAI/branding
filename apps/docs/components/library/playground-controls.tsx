import { Checkbox, Fieldset, Select } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import type { Control, Value } from '@/lib/playground-code'

const styles = stylex.create({
  row: { display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 'var(--os-space-4)', paddingTop: 'var(--os-space-2)' },
})

export function PlaygroundControls({ controls, values, onChange }: { controls: Control[], values: Record<string, Value>, onChange: (name: string, value: Value) => void }) {
  const t = useTranslations('library.page')
  return (
    <Fieldset legend={t('controls')}>
      <div {...stylex.props(styles.row)}>
        {controls.map(({ name, options, standard }) => options
          ? (
            <Select key={name} label={<span lang="en">{name}</span>} value={String(values[name] ?? '')} onChange={(event) => onChange(name, event.target.value || undefined)}>
              {standard === undefined && <option value="">{t('notSet')}</option>}
              {options.map((option) => <option key={option} lang="en">{option}</option>)}
            </Select>
          )
          : <Checkbox key={name} label={<span lang="en">{name}</span>} checked={values[name] === true} onChange={(event) => onChange(name, event.target.checked)} />)}
      </div>
    </Fieldset>
  )
}
