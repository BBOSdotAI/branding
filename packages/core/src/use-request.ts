import { useRef, useState } from 'react'
import { readAnswer, type Answer } from './answer.ts'

/** One request at a time. refusal is why the last one failed, or ''. send gives true when the server accepted. */
export function useRequest(errorText: string) {
  const [sending, setSending] = useState(false)
  const [refusal, setRefusal] = useState('')
  // Two clicks can run before the next render, where "sending" is still false.
  const busy = useRef(false)

  async function send(request: () => Answer | undefined) {
    if (busy.current) return false
    busy.current = true
    setSending(true)
    setRefusal('')
    const answer = await readAnswer(request, errorText)
    busy.current = false
    setSending(false)
    setRefusal(answer)
    return !answer
  }

  return { sending, refusal, send }
}
