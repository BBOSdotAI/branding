import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ArtifactList, ArtifactRow } from './artifact-row.tsx'

test('the whole row is one link that says the file, who made it and which version', () => {
  render(<ArtifactList><ArtifactRow name="Report.pdf" author="Research Agent" version="1.2" href="/artifacts/1" /></ArtifactList>)
  const link = screen.getByRole('link', { name: /^Report\.pdf Research Agent · Version 1\.2 ?Open$/ })
  expect([link.getAttribute('href'), link.parentElement?.tagName]).toEqual(['/artifacts/1', 'LI'])
  expect(screen.getByRole('list').children).toHaveLength(1)
})

test('takes the link of a router and the words of the project, and keeps its own place in the list', () => {
  render(<ArtifactList><ArtifactRow name="a.docx" author="B" version={3} href="/a" versionLabel="Bản" openLabel="Mở" className="mine" render={<a className="router" data-router />} id="r" /></ArtifactList>)
  const link = screen.getByRole('link')
  expect([link.getAttribute('href'), link.id, link.hasAttribute('data-router'), link.classList.contains('router'), link.textContent]).toEqual(['/a', 'r', true, true, 'a.docx B · Bản 3Mở'])
  expect(link.parentElement!.classList.contains('mine')).toBe(true)
})

test('hidden hides the row, not only its link', () => {
  render(<ArtifactList><ArtifactRow name="a" author="B" version={1} href="/a" hidden /></ArtifactList>)
  expect(screen.getByRole('list').querySelector('li')!.hidden).toBe(true)
})
