import { doc as login } from './screens/login/login.doc.ts'
import { doc as settingsForm } from './screens/settings-form/settings-form.doc.ts'
import { doc as taskDashboard } from './screens/task-dashboard/task-dashboard.doc.ts'
import { doc as kanbanBoard } from './screens/kanban-board/kanban-board.doc.ts'
import { doc as aiChat } from './screens/ai-chat/ai-chat.doc.ts'
import { doc as agentApproval } from './screens/agent-approval/agent-approval.doc.ts'
import { doc as runHistory } from './screens/run-history/run-history.doc.ts'
import { doc as telegramMiniApp } from './screens/telegram-mini-app/telegram-mini-app.doc.ts'
import { doc as landingHero } from './screens/landing-hero/landing-hero.doc.ts'
import { doc as socialCover } from './illustrations/social-cover/social-cover.doc.ts'
import { doc as pitchSlide } from './illustrations/pitch-slide/pitch-slide.doc.ts'

/** Everything that "88os add" copies into a project, in the order of the lists. The files of one are in <kind>s/<slug>/. */
export const RESOURCES = {
  login,
  'settings-form': settingsForm,
  'task-dashboard': taskDashboard,
  'kanban-board': kanbanBoard,
  'ai-chat': aiChat,
  'agent-approval': agentApproval,
  'run-history': runHistory,
  'telegram-mini-app': telegramMiniApp,
  'landing-hero': landingHero,
  'social-cover': socialCover,
  'pitch-slide': pitchSlide,
}
