import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { ChatComposer, type ChatComposerProps } from './chat-composer.tsx'

const composer = (props: Partial<ChatComposerProps> = {}) => <ChatComposer onSend={async () => {}} {...props} />
const field = () => screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Message' })
const button = (name: string) => screen.getByRole('button', { name })
afterEach(() => vi.unstubAllGlobals())

test('Enter sends the trimmed text once and empties the field, Shift+Enter starts a new line', async () => {
  const onSend = vi.fn(async () => {})
  render(composer({ onSend }))
  await userEvent.type(field(), ' Find{Shift>}{Enter}{/Shift}open orders {Enter}')
  expect(onSend.mock.calls).toEqual([[{ text: 'Find\nopen orders', files: [], model: undefined, permissions: [] }]])
  expect([field().value, document.activeElement === field()]).toEqual(['', true])
})

test('the Enter that chooses a word of an input method does not send', async () => {
  const onSend = vi.fn(async () => {})
  render(composer({ onSend }))
  await userEvent.type(field(), 'tiếng Việt')
  fireEvent.keyDown(field(), { key: 'Enter', isComposing: true })
  fireEvent.keyDown(field(), { key: 'Enter', keyCode: 229 }) // Safari
  expect(onSend).not.toHaveBeenCalled()
  fireEvent.keyDown(field(), { key: 'Enter', repeat: true }) // a held key
  expect(onSend).not.toHaveBeenCalled()
  await act(async () => { fireEvent.keyDown(field(), { key: 'Enter' }) })
  expect(onSend).toHaveBeenCalledTimes(1)
})

test('on a touch screen Enter starts a new line, and the button sends', async () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  const onSend = vi.fn(async () => {})
  render(composer({ onSend }))
  await userEvent.type(field(), 'One{Enter}two')
  expect([field().value, onSend.mock.calls.length]).toEqual(['One\ntwo', 0])
  await userEvent.click(button('Send'))
  expect(onSend).toHaveBeenCalledTimes(1)
})

test('blank text is not sent', async () => {
  const onSend = vi.fn(async () => {})
  render(composer({ onSend }))
  await userEvent.type(field(), '   {Enter}')
  await userEvent.click(button('Send'))
  expect([onSend.mock.calls.length, button('Send').getAttribute('aria-disabled')]).toEqual([0, 'true'])
})

test('a refused message stays, with the reason, and can be sent again', async () => {
  let answer!: (message?: string) => void
  const onSend = vi.fn(() => new Promise<string | void>((resolve) => { answer = resolve }))
  render(composer({ onSend, defaultText: 'Send the report' }))
  await userEvent.click(button('Send'))
  await userEvent.type(field(), 'more{Enter}')
  expect([onSend.mock.calls.length, field().value, field().readOnly]).toEqual([1, 'Send the report', true])
  await act(async () => answer('Your plan has no messages left.'))
  expect([screen.getByRole('alert').textContent, field().value]).toEqual(['Your plan has no messages left.', 'Send the report'])
  await userEvent.type(field(), '{Enter}')
  expect(onSend).toHaveBeenCalledTimes(2)
  await act(async () => answer())
  expect([screen.queryByRole('alert'), field().value]).toEqual([null, ''])
})

test('while the agent answers, Stop takes the place of Send and Enter keeps the text', async () => {
  const onSend = vi.fn(async () => {})
  const onStop = vi.fn(async () => {})
  render(composer({ onSend, onStop, running: true }))
  await userEvent.type(field(), 'Next{Enter}')
  expect([onSend.mock.calls.length, field().value, screen.queryByRole('button', { name: 'Send' })]).toEqual([0, 'Next', null])
  fireEvent.click(button('Stop'), { detail: 2 }) // the end of a double click on Send
  expect(onStop).not.toHaveBeenCalled()
  await userEvent.click(button('Stop'))
  expect(onStop).toHaveBeenCalledTimes(1)
})

test('sends the files, the model and the permissions that are on the screen', async () => {
  const onSend = vi.fn<ChatComposerProps['onSend']>(async () => {})
  const { container } = render(composer({
    onSend, attach: '.csv', defaultText: 'Go', defaultPermissions: ['read'],
    models: [{ value: 'fast', label: 'Fast' }, { value: 'deep', label: 'Deep' }],
    permissions: [{ value: 'read', label: 'Read files' }, { value: 'mail', label: 'Send email' }],
  }))
  const [one, two] = ['one.csv', 'two.csv'].map((name) => new File(['x'], name, { type: 'text/csv' })) as [File, File]
  await userEvent.upload(container.querySelector<HTMLInputElement>('input[type=file]')!, [one, two])
  await userEvent.click(button('Remove one.csv'))
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Model' }), 'Deep')
  screen.getByText('Read files')
  await userEvent.click(button('Permissions'))
  await userEvent.click(await screen.findByRole('checkbox', { name: 'Send email' }))
  await userEvent.keyboard('{Escape}')
  screen.getByText('Read files, Send email')
  await userEvent.click(button('Send'))
  expect(onSend.mock.calls).toEqual([[{ text: 'Go', files: [two], model: 'deep', permissions: ['read', 'mail'] }]])
  expect(screen.queryByRole('list', { name: 'Attached files' })).toBeNull()
})

test('says that the agent asks first when nothing is granted, and does not submit a form around it', () => {
  render(composer({ permissions: [{ value: 'mail', label: 'Send email' }] }))
  screen.getByText('The agent asks before it acts')
  expect(fireEvent.submit(field().form!)).toBe(false)
})
