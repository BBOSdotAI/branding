import { Choice, type ChoiceProps } from '../choice.tsx'

export type SwitchProps = ChoiceProps

/** The whole row is the click target. className, style and hidden go to the label, ref and the rest to the input. */
export function Switch(props: SwitchProps) {
  return <Choice {...props} type="switch" />
}
