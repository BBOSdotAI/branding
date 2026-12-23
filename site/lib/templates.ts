/** Files in kit/templates. width and height are the size of the page in the preview. Titles are in messages/, under "templates.items". */
export const TEMPLATES = [
  { name: 'landing-hero', category: 'marketing', width: 1440, height: 900 },
  { name: 'task-dashboard', category: 'dashboard', width: 1440, height: 900 },
  { name: 'kanban-board', category: 'dashboard', width: 1440, height: 900 },
  { name: 'login', category: 'form', width: 1440, height: 900 },
  { name: 'settings-form', category: 'form', width: 1440, height: 900 },
  { name: 'ai-chat', category: 'agent', width: 1440, height: 900 },
  { name: 'agent-approval', category: 'agent', width: 1440, height: 900 },
  { name: 'telegram-mini-app', category: 'mobile', width: 390, height: 760 },
  { name: 'social-cover', category: 'media', width: 1080, height: 1350 },
  { name: 'pitch-slide', category: 'media', width: 1920, height: 1080 },
] as const

/** The filter on /templates. */
export const CATEGORIES = ['dashboard', 'form', 'agent', 'marketing', 'mobile', 'media'] as const
