'use client'

import { Button, ButtonLink, Card, Logo, ParticleCanvas, Reveal, TopBar, Workflow } from '@88os/core'
import { useState } from 'react'
import './landing-hero.css'

const english = {
  mainNav: 'Main',
  how: 'How it works',
  eyebrow: 'Task OS',
  title: 'Intelligence in Motion',
  intro: 'People and AI agents share one flow of work: requests, work, approval and reports in one place.',
  start: 'Get started',
  pause: 'Pause motion',
  play: 'Play motion',
  pathTitle: 'One request, one clear path',
  pathText: 'Every task takes the same path: a person assigns it, agents do the work, and an admin approves it before it is completed.',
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
  assign: 'Assign',
  assignText: 'Give work to a person or an agent, with a priority and a due date.',
  reviewText: 'No task completes itself. An admin approves it, or sends it back with a reason.',
  report: 'Report',
  reportText: 'Every change of status goes straight to Telegram.',
}

export type LandingHeroText = typeof english

export default function LandingHero({ text = english }: { text?: LandingHeroText }) {
  const [paused, setPaused] = useState(false)
  return (
    <>
      <TopBar className="landing-wide" brand={{ label: <Logo />, href: '#top' }}>
        <nav aria-label={text.mainNav}>
          <ButtonLink className="landing-nav" variant="ghost" href="#how">{text.how}</ButtonLink>
        </nav>
      </TopBar>

      <main className="landing-wide">
        <div className="landing-hero">
          {/* First in the page, so that the words are painted over it. On a narrow screen it moves below them. */}
          <ParticleCanvas className="landing-dots" shape="sphere" paused={paused} />
          <Reveal className="landing-words">
            <p className="landing-eyebrow">{text.eyebrow}</p>
            <h1>{text.title}</h1>
            <p className="landing-muted">{text.intro}</p>
            <div><ButtonLink variant="primary" href="#start">{text.start}</ButtonLink></div>
          </Reveal>
          <Button className="landing-pause" variant="ghost" onClick={() => setPaused(!paused)}>{paused ? text.play : text.pause}</Button>
        </div>

        <section className="landing-section" id="how">
          <div className="landing-stack">
            <h2>{text.pathTitle}</h2>
            <p className="landing-muted">{text.pathText}</p>
          </div>
          <Workflow
            label={text.workflow}
            start={{ name: text.request, detail: text.fromTelegram }}
            agents={[
              { name: text.researchAgent, state: 'done', stateLabel: text.done },
              { name: text.contentAgent, state: 'running', stateLabel: text.running },
              { name: text.designAgent, state: 'idle', stateLabel: text.idle },
            ]}
            end={{ name: text.review, detail: text.adminApproves }}
          />
          <Reveal className="landing-cards">
            <Card title={text.assign}><p className="landing-card-text">{text.assignText}</p></Card>
            <Card title={text.review}><p className="landing-card-text">{text.reviewText}</p></Card>
            <Card title={text.report}><p className="landing-card-text">{text.reportText}</p></Card>
          </Reveal>
        </section>
      </main>

      <footer className="landing-wide">
        <div className="landing-footer"><Logo /></div>
      </footer>
    </>
  )
}
