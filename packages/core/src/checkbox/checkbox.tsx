import { Choice, type ChoiceProps } from '../choice.tsx'

export type CheckboxProps = ChoiceProps

/** The whole row is the click target. className, style and hidden go to the label, ref and the rest to the input. */
export function Checkbox(props: CheckboxProps) {
  return <Choice {...props} type="checkbox" />
}
