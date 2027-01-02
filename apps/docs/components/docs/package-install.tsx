'use client'

import { Tabs } from '@88os/core'
import { useTranslations } from 'next-intl'
import { CodeBlock } from '@/components/code-block'
import { chooseManager, type Manager, MANAGERS, useManager } from '@/lib/package-manager'

/** install: a package is added. run: a command of a package that is not installed. */
const COMMANDS: Record<'install' | 'run', Record<Manager, string>> = {
  install: { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' },
  run: { npm: 'npx', pnpm: 'pnpm dlx', yarn: 'yarn dlx', bun: 'bunx' },
}

/** A command for the package manager of the reader. what: the words after "npm install" or "npx". */
export function PackageInstall({ what, mode = 'install' }: { what: string, mode?: 'install' | 'run' }) {
  const t = useTranslations('library.page')
  return (
    <Tabs
      look="line"
      label={t('packageManager')}
      value={useManager()}
      onValueChange={(manager) => chooseManager(manager as Manager)}
      tabs={MANAGERS.map((manager) => {
        const text = `${COMMANDS[mode][manager]} ${what}`
        return { value: manager, label: manager, content: <CodeBlock text={text} name={text} /> }
      })}
    />
  )
}
