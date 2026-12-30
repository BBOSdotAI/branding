import * as stylex from '@stylexjs/stylex'
import { Avatar } from './avatar/avatar.tsx'
import type { Actor } from './run-types.ts'
import { size } from './theme/tokens.stylex.ts'

const styles = stylex.create({
  actor: { boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', gap: size['--os-space-1'], minWidth: 0 },
})

/** Who did it. The shape of the avatar tells a person from an agent. */
export function ActorName({ actor }: { actor: Actor }) {
  return <span {...stylex.props(styles.actor)}><Avatar aria-hidden name={actor.name} kind={actor.kind} size="small" />{actor.name}</span>
}
