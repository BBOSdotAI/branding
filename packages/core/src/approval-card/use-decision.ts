import { useRef, useState } from 'react'

export type Decision = 'approve' | 'reject'
export type Id = string | number
/** The message to show when the server refuses, or nothing when it accepts. */
export type Answer = Promise<string | void>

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
    let answer: string
    try {
      const result: unknown = await request()
      // Anything but nothing is a refusal, so a handler that returns a response object shows up at once.
      answer = result == null ? '' : (typeof result === 'string' && result) || errorText
    } catch (error) {
      // Next rejects the promise of a Server Action that called redirect(), after the server did its work.
      answer = String((error as { digest?: unknown } | null)?.digest).startsWith('NEXT_REDIRECT') ? '' : errorText
    }
    busy.current.delete(requestId)
    keep(answer)
  }

  return { sending, refusal: sent?.answer, send }
}
