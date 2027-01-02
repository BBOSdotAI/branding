'use client'

import { Combobox as Base } from '@base-ui/react/combobox'
import * as stylex from '@stylexjs/stylex'
import { useMemo } from 'react'
import { ControlBox, innerClassName } from '../control-box.tsx'
import type { ControlSize } from '../control-styles.ts'
import { Field, type FieldProps } from '../field/field.tsx'
import { popupStyles } from '../popup-styles.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'
import { useGlide } from '../use-glide.ts'

const styles = stylex.create({
  // The chips and the input share the lines of the box.
  chips: { display: 'contents' },
  chip: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '2px',
    minHeight: '24px',
    maxWidth: '100%',
    paddingInlineStart: size['--os-space-2'],
    paddingInlineEnd: '2px',
    borderRadius: '6px',
    backgroundColor: color['--os-mark'],
    color: color['--os-text'],
    fontSize: type['--os-size-small'],
    fontWeight: 500,
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
  },
  button: {
    display: 'grid',
    placeItems: 'center',
    flex: 'none',
    width: '20px',
    height: '20px',
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: '4px',
    backgroundColor: 'transparent',
    color: { default: color['--os-muted'], ':not(:disabled):hover': color['--os-text'], ':disabled': color['--os-border-strong'] },
    cursor: { default: 'pointer', ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    // On a touch screen the finger may miss the small button.
    position: 'relative',
    '::after': { content: { default: null, '@media (pointer: coarse)': '""' }, position: 'absolute', inset: '-8px' },
  },
  popup: { display: 'flex', flexDirection: 'column', width: 'var(--anchor-width)', minWidth: '180px', maxHeight: 'min(var(--available-height), 320px)' },
  list: {
    minHeight: 0,
    padding: { default: size['--os-space-1'], '[data-empty]': 0 },
    overflowY: 'auto',
    outline: 'none',
    '::before': { insetInline: size['--os-space-1'] },
  },
  mark: { marginInlineStart: 'auto', display: 'flex' },
  empty: { padding: { default: size['--os-space-4'], ':empty': 0 }, color: color['--os-muted'] },
})

const icon = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

export type ComboboxOption = { value: string; label: string; disabled?: boolean }

type Choice =
  | { multiple?: false; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void }
  | { multiple: true; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void }

export type ComboboxProps = Omit<FieldProps, 'children'> & Choice & {
  /** What can be chosen. Each value is used once. */
  options: ComboboxOption[]
  placeholder?: string
  /** Shown when no option has the typed text. */
  emptyLabel?: string
  /** Names the button that opens the list. */
  openLabel?: string
  /** Names the button of a chosen option that takes it away, before its label. */
  removeLabel?: string
  /** 28, 36 or 44px high. */
  size?: ControlSize
  disabled?: boolean
  required?: boolean
  /** Sends the value with the form. */
  name?: string
  /** Where the list is added, when a theme is set on a part of the page. Default: <body>. Pass the ref, not ref.current. */
  container?: Base.Portal.Props['container']
}

/** className, style and hidden go to the outer element. */
export function Combobox({ label, hint, error, id, className, style, hidden, 'aria-describedby': describedBy, 'aria-invalid': invalid, options, multiple, value, defaultValue, onValueChange, placeholder, emptyLabel = 'No results.', openLabel = 'Show the list', removeLabel = 'Remove', size: height, disabled, required, name, container }: ComboboxProps) {
  const glide = useGlide()
  const items = useMemo(() => Base.createItems(options, { getValue: (option) => option.value, getLabel: (option) => option.label }), [options])
  const labelOf = (chosen: string) => options.find((option) => option.value === chosen)?.label ?? chosen
  const choice = { multiple, value, defaultValue, onValueChange } as { multiple?: boolean; value?: string; defaultValue?: string; onValueChange?: (value: string | string[] | null) => void }
  return (
    <Field label={label} hint={hint} error={error} id={id} className={className} style={style} hidden={hidden} aria-describedby={describedBy} aria-invalid={invalid}>
      {(control) => {
        const input = <Base.Input {...control} placeholder={placeholder} className={innerClassName} />
        return (
          <Base.Root items={items} {...choice as object} name={name} disabled={disabled} required={required} autoHighlight>
            <Base.InputGroup
              render={(
                <ControlBox
                  invalid={control['aria-invalid']}
                  size={height}
                  wrap={multiple}
                  end={<Base.Trigger aria-label={openLabel} {...stylex.props(styles.button)}><svg {...icon}><path d="m7 15 5 5 5-5M7 9l5-5 5 5" /></svg></Base.Trigger>}
                />
              )}
            >
              {multiple ? (
                <Base.Chips {...stylex.props(styles.chips)}>
                  <Base.Value>
                    {(chosen: string[]) => chosen.map((one) => (
                      <Base.Chip key={one} data-chip="" aria-label={labelOf(one)} {...stylex.props(styles.chip)}>
                        {labelOf(one)}
                        <Base.ChipRemove aria-label={`${removeLabel} ${labelOf(one)}`} {...stylex.props(styles.button)}><svg {...icon} width={12} height={12}><path d="M18 6 6 18M6 6l12 12" /></svg></Base.ChipRemove>
                      </Base.Chip>
                    ))}
                  </Base.Value>
                  {input}
                </Base.Chips>
              ) : input}
            </Base.InputGroup>
            <Base.Portal container={container ?? undefined}>
              <Base.Positioner align="start" sideOffset={6} collisionPadding={8} {...stylex.props(popupStyles.positioner)}>
                <Base.Popup {...stylex.props(popupStyles.popup, styles.popup)}>
                  <Base.Empty {...stylex.props(styles.empty)}>{emptyLabel}</Base.Empty>
                  <Base.List ref={glide} {...stylex.props(popupStyles.glide, styles.list)}>
                    {(option: ComboboxOption) => (
                      <Base.Item key={option.value} value={option.value} disabled={option.disabled} {...stylex.props(popupStyles.row)}>
                        {option.label}
                        <Base.ItemIndicator {...stylex.props(styles.mark)}><svg {...icon}><path d="M20 6 9 17l-5-5" /></svg></Base.ItemIndicator>
                      </Base.Item>
                    )}
                  </Base.List>
                </Base.Popup>
              </Base.Positioner>
            </Base.Portal>
          </Base.Root>
        )
      }}
    </Field>
  )
}
