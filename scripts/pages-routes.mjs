import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { eventPath, routes, teamPath } from '../src/app/routes.ts'
import { demoEventIds, demoPersonIds } from '../src/shared/api/demoIds.ts'

const output = new URL('../dist/', import.meta.url)
const html = await readFile(new URL('index.html', output), 'utf8')
const people = Object.values(demoPersonIds)
const paths = [
  routes.calendar, routes.settings, routes.plans, routes.invitations, teamPath(),
  ...people.map(id => teamPath(undefined, id)),
  ...Object.values(demoEventIds).flatMap(eventId => [
    eventPath(eventId), teamPath(eventId), ...people.map(personId => teamPath(eventId, personId)),
  ]),
]

// GitHub Pages serves directory indexes for known routes and 404.html for other paths.
await Promise.all(paths.map(async pathname => {
  const directory = new URL(`.${pathname}/`, output)
  await mkdir(directory, { recursive: true })
  await writeFile(new URL('index.html', directory), html)
}))
await writeFile(new URL('404.html', output), html)
