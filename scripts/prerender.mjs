// Inserts the server-rendered page into dist/index.html so crawlers and
// no-JavaScript visitors receive the full content. Runs after both Vite builds.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = `${root}dist/index.html`
const serverEntry = pathToFileURL(`${root}dist-server/entry-server.js`).href

const { render } = await import(serverEntry)
const template = await readFile(indexPath, 'utf8')
const marker = '<div id="root"></div>'

if (!template.includes(marker)) {
  throw new Error('dist/index.html has no empty #root to fill.')
}

const html = template.replace(marker, `<div id="root">${render()}</div>`)
await writeFile(indexPath, html)
await rm(`${root}dist-server`, { recursive: true, force: true })
console.log(`prerendered dist/index.html (${Math.round(html.length / 1024)} kB)`)
