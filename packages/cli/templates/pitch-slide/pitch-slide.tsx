import { Logo, Workflow } from '@88os/core'
import './pitch-slide.css'

const english = {
  eyebrow: 'How it works',
  title: 'One request, three agents, one review',
  workflow: 'Workflow',
  request: 'Request',
  fromTelegram: 'From Telegram',
  researchAgent: 'Research Agent',
  contentAgent: 'Content Agent',
  designAgent: 'Design Agent',
  done: 'Done',
  running: 'Running',
  idle: 'Idle',
  review: 'Review',
  adminApproves: 'Admin approves',
  note: 'Agents do the repetitive work. The final decision stays with the admin.',
}

export type PitchSlideText = typeof english

/** 1920 × 1080 pixels, for a projector or a picture of that size. */
export default function PitchSlide({ text = english }: { text?: PitchSlideText }) {
  return (
    <main className="pitch-slide">
      <header>
        <Logo />
        <span className="pitch-slide-eyebrow">{text.eyebrow}</span>
      </header>
      <h1>{text.title}</h1>
      <Workflow
        className="pitch-slide-flow"
        label={text.workflow}
        start={{ name: text.request, detail: text.fromTelegram }}
        agents={[
          { name: text.researchAgent, state: 'done', stateLabel: text.done },
          { name: text.contentAgent, state: 'running', stateLabel: text.running },
          { name: text.designAgent, state: 'idle', stateLabel: text.idle },
        ]}
        end={{ name: text.review, detail: text.adminApproves }}
      />
      <p>{text.note}</p>
    </main>
  )
}
