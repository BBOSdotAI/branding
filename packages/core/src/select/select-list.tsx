import { Select as Base } from '@base-ui/react/select'
import * as stylex from '@stylexjs/stylex'
import { type ComponentProps, type ReactNode, type Ref, useCallback, useState } from 'react'
import { controlClassName, type ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { holdPress } from '../hold-press.ts'
import { popupStyles } from '../popup-styles.ts'
import { StatusMark } from '../status-mark.tsx'
import { useGlide } from '../use-glide.ts'
import { listStyles as styles } from './select-list-styles.ts'
import { useTick } from './use-tick.ts'

/** description: a line under the label. meta: a short fact at the end of the row, such as an id. icon: an svg with its own size, 16px as a rule. */
export type SelectOption = { value: string; label: string; description?: string; meta?: string; icon?: ReactNode; disabled?: boolean }

export type SelectGroup = { label: string; options: SelectOption[] }

export type SelectListProps = Pick<FieldProps, 'label' | 'hint' | 'error' | 'className' | 'style' | 'hidden'> & Pick<ComponentProps<'button'>, 'id' | 'aria-describedby' | 'aria-invalid'> & {
  /** What can be chosen, as rows that we draw. Each value is used once. Without it, put option elements inside for the list of the browser. */
  options: (SelectOption | SelectGroup)[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string) => void
  /** Shown while nothing is chosen. */
  placeholder?: string
  /** 28, 36 or 44px high. */
  size?: ControlSize
  disabled?: boolean
  required?: boolean
  /** Sends the value with the form. */
  name?: string
  /** Where the list is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
  /** The button that opens the list. */
  ref?: Ref<HTMLButtonElement>
}

const Rows = ({ options, chosen }: { options: SelectOption[], chosen: string | null }) => options.map(({ value, label, description, meta, icon, disabled }) => (
  <Base.Item key={value} value={value} label={label} disabled={disabled} data-chosen={value === chosen ? '' : undefined} {...stylex.props(popupStyles.row, styles.row)}>
    {icon}
    <span {...stylex.props(styles.text)}>
      <Base.ItemText render={<span />} data-label="">{label}</Base.ItemText>
      {description && <span {...stylex.props(styles.description)}>{description}</span>}
    </span>
    {meta && <span {...stylex.props(styles.meta)}>{meta}</span>}
  </Base.Item>
))

/** Select with options: a button, and a list that we draw. */
export function SelectList({ label, hint, error, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, options, value, defaultValue = null, onValueChange, placeholder = 'Choose', size, disabled, required, name, container, ref }: SelectListProps) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value === undefined ? own : value
  const glide = useGlide()
  const tick = useTick(chosen)
  const { place } = tick
  const list = useCallback((element: HTMLDivElement | null) => {
    const stops = [place(element), glide(element)]
    return () => stops.forEach((stop) => stop?.())
  }, [glide, place])
  const option = options.flatMap((entry) => 'options' in entry ? entry.options : entry).find((entry) => entry.value === chosen)
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => (
        <Base.Root
          value={chosen}
          onValueChange={(next: string | null) => {
            if (next === null) return
            setOwn(next)
            onValueChange?.(next)
          }}
          open={tick.open}
          onOpenChange={tick.onOpenChange}
          name={name}
          disabled={disabled}
          required={required}
        >
          <Base.Trigger {...control} ref={ref} onPointerDown={holdPress} className={controlClassName(control['aria-invalid'], styles.trigger, size)}>
            {option?.icon}
            <span {...stylex.props(styles.value, !option && styles.placeholder)}>{option ? option.label : placeholder}</span>
            {option?.meta && <span {...stylex.props(styles.meta)}>{option.meta}</span>}
            <Base.Icon render={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" />} {...stylex.props(styles.arrows)}>
              <path d="m7 15 5 5 5-5M7 9l5-5 5 5" />
            </Base.Icon>
          </Base.Trigger>
          <Base.Portal container={container ?? undefined}>
            <Base.Positioner align="start" sideOffset={6} collisionPadding={8} alignItemWithTrigger={false} {...stylex.props(popupStyles.positioner)}>
              <Base.Popup {...stylex.props(popupStyles.popup, styles.popup)}>
                <Base.List ref={list} {...stylex.props(popupStyles.glide, styles.list)}>
                  {options.map((entry) => 'options' in entry ? (
                    <Base.Group key={entry.label} {...stylex.props(styles.group)}>
                      <Base.GroupLabel {...stylex.props(styles.groupLabel)}>{entry.label}</Base.GroupLabel>
                      <Rows options={entry.options} chosen={chosen} />
                    </Base.Group>
                  ) : <Rows key={entry.value} options={[entry]} chosen={chosen} />)}
                  <span aria-hidden="true" {...stylex.props(styles.tick)}><StatusMark bare state={!option ? 'none' : tick.moving ? 'idle' : 'done'} /></span>
                </Base.List>
              </Base.Popup>
            </Base.Positioner>
          </Base.Portal>
        </Base.Root>
      )}
    </Field>
  )
}
