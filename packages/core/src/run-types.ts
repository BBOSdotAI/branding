// The data of a run, as the server sends it. Plain objects: no component of its own, no functions.
import type { AgentState } from './agent-state-styles.ts'

export type Actor = { kind: 'person' | 'agent'; name: string }

/** One step. "state" is the state of this step now, "at" is the time as it is shown: "14:02". */
export type RunEvent = { id: string; at: string; actor: Actor; state: AgentState; title: string; detail?: string }

/** null for a time that nobody measured, never 0. */
export type ToolCallData = { id: string; tool: string; state: AgentState; input: string; output?: string; error?: string; durationMs: number | null }

/** One version of a piece of work. "id" is sent with a decision, "version" is what people read. */
export type Revision = {
  id: string
  version: string | number
  at: string
  author: Actor
  summary: string
  decision?: { by: Actor; at: string; result: 'approved' | 'rejected'; reason?: string }
}
