'use client'

import { Button, Input, toast } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { type FormEvent, useRef, useState } from 'react'

const isAddress = (text: string) => /^\S+@\S+\.\S+$/.test(text)

const styles = stylex.create({
  form: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '12px', width: '100%', maxWidth: '296px' },
})

/** Nothing leaves the page. */
export function FormTile() {
  const [email, setEmail] = useState('')
  const [wrong, setWrong] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  function send(event: FormEvent) {
    event.preventDefault()
    setWrong(!isAddress(email))
    if (isAddress(email)) toast({ title: `Report goes to ${email}` })
    else input.current!.focus()
  }

  return (
    <form noValidate onSubmit={send} {...stylex.props(styles.form)}>
      <Input
        ref={input}
        type="email"
        label="Email"
        placeholder="name@example.com"
        autoComplete="off"
        hint="We send one report every Monday."
        error={wrong && 'Write it like name@example.com'}
        value={email}
        onChange={({ target }) => { setEmail(target.value); if (isAddress(target.value)) setWrong(false) }}
      />
      <Button variant="primary" type="submit">Send me the report</Button>
    </form>
  )
}
