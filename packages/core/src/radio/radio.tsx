import { Choice, type ChoiceProps } from '../choice.tsx'

export type RadioProps = ChoiceProps & {
  /** The radios of one name are one choice. */
  name: string
}

/** The whole row is the click target. className, style and hidden go to the label, ref and the rest to the input. */
export function Radio(props: RadioProps) {
  return <Choice {...props} type="radio" />
}
