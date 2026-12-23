import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

type ToggleButtonsProps<Name extends string> = { label: string, names: readonly Name[], value: Name, onChange: (name: Name) => void, textOf?: (name: Name) => ReactNode }

/** One choice out of a few. The outline marks the current one, so it does not depend on a shade of grey. */
export function ToggleButtons<Name extends string>({ label, names, value, onChange, textOf = (name) => name }: ToggleButtonsProps<Name>) {
  return (
    <div className="os-row" role="group" aria-label={label}>
      {names.map((name) => (
        <Button key={name} className="px-4" variant={name === value ? 'outline' : 'ghost'} size="lg" aria-pressed={name === value} onClick={() => onChange(name)}>{textOf(name)}</Button>
      ))}
    </div>
  )
}
