/** The message to show when the server refuses, or nothing when it accepts. */
export type Answer = Promise<string | void>

/** '' when the server accepted, or why it refused. */
export async function readAnswer(request: () => Answer | undefined, errorText: string) {
  try {
    const result: unknown = await request()
    // Anything but nothing is a refusal, so a handler that returns a response object shows up at once.
    return result == null ? '' : (typeof result === 'string' && result) || errorText
  } catch (error) {
    // Next rejects the promise of a Server Action that called redirect(), after the server did its work.
    return String((error as { digest?: unknown } | null)?.digest).startsWith('NEXT_REDIRECT') ? '' : errorText
  }
}
