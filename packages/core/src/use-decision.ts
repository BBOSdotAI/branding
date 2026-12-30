import { useRef, useState } from 'react'
import { readAnswer, type Answer } from './answer.ts'

export type Decision = 'approve' | 'reject'
export type Id = string | number

/** answer: undefined while the server is busy, '' when it accepted, or why it refused. */
type Sent = { revision: Id, decision: Decision, answer?: string }

/**
 * One decision at a time for each request: locked while the server answers, and after it accepts until the
 * revision or the status changes. Kept by requestId, so switching away and back does not unlock.
 */
export function useDecision(requestId: Id, revision: Id, pending: boolean, errorText: string) {
  const [all, setAll] = useState<ReadonlyMap<Id, Sent>>(new Map())
  // Two clicks can run before the next render, where "sending" is still empty.
  const busy = useRef(new Set<Id>())
  const sent = all.get(requestId)
  const sending = sent && (sent.answer === undefined || (sent.answer === '' && sent.revision === revision)) ? sent.decision : null

  // A decided request has nothing left to lock, and it may be opened again with the same revision.
  if (!pending && sent?.answer !== undefined) {
    setAll((now) => {
      const next = new Map(now)
      next.delete(requestId)
      return next
    })
  }

  async function send(decision: Decision, seen: Id, request: () => Answer | undefined) {
    if (sending || busy.current.has(requestId)) return
    busy.current.add(requestId)
    const keep = (answer?: string) => setAll((now) => new Map(now).set(requestId, { revision: seen, decision, answer }))
    keep()
    const answer = await readAnswer(request, errorText)
    busy.current.delete(requestId)
    keep(answer)
  }

  return { sending, refusal: sent?.answer, send }
}
