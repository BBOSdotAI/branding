'use client'

import { Button, ButtonLink, Card, Input, Logo } from '@88os/core'
import { type FormEvent, useId, useRef, useState } from 'react'
import './login.css'

const english = {
  title: 'Sign in',
  subtitle: 'Use your company account to open Task OS.',
  email: 'Email',
  password: 'Password',
  submit: 'Sign in',
  submitting: 'Signing in',
  forgot: 'Forgot password?',
  or: 'or',
  google: 'Continue with Google',
  refused: 'Wrong email or password. Try again, or reset your password.',
  offline: 'Could not reach the server. Check your connection and try again.',
}

export type LoginText = typeof english

/**
 * Connect: send the email and password to your server over HTTPS. Return the message to show, or nothing when the person is signed in.
 * `fetch` does not throw on 401 or 500: check `response.ok`. Use one message for an unknown email and a wrong password, so that nobody can find out who has an account.
 */
async function signIn(credentials: { email: string, password: string }, text: LoginText): Promise<string | void> {
  return text.refused
}

export default function Login({ text = english }: { text?: LoginText }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<{ message: string, refused?: boolean }>({ message: '' })
  const password = useRef<HTMLInputElement>(null)
  const errorId = useId()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    setError({ message: '' })
    setBusy(true)
    try {
      const message = await signIn({ email: String(data.get('email')), password: String(data.get('password')) }, text)
      if (!message) return location.replace('/') // "Back" must not return to this page
      setError({ message, refused: true })
    } catch {
      setError({ message: text.offline })
    }
    setBusy(false)
    password.current?.focus()
  }

  return (
    <main className="login-page">
      <a className="login-logo" href="#home"><Logo /></a>
      <Card as="div" className="login-card">
        <div>
          <h1>{text.title}</h1>
          <p className="login-muted">{text.subtitle}</p>
        </div>
        {/* method="post" keeps the password out of the address when the script does not run. */}
        <form className="login-form" method="post" onSubmit={submit} onInput={() => setError({ message: '' })}>
          <Input label={text.email} name="email" type="email" autoComplete="username" required aria-describedby={errorId} aria-invalid={error.refused} />
          <div className="login-password">
            <Input ref={password} label={text.password} name="password" type="password" autoComplete="current-password" required aria-describedby={errorId} aria-invalid={error.refused} />
            <p className="login-error" id={errorId} role="alert">{error.message}</p>
          </div>
          <Button type="submit" variant="primary" loading={busy}>{busy ? text.submitting : text.submit}</Button>
          <ButtonLink variant="ghost" href="#forgot-password">{text.forgot}</ButtonLink>
        </form>
        <p className="login-or">{text.or}</p>
        <ButtonLink href="#google">{text.google}</ButtonLink>
      </Card>
    </main>
  )
}
