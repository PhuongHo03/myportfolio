// Writes the rendered page into dist/index.html, so text shows before any script runs.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'vite'

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', copyPublicDir: false } })
const { render } = await import('../dist-ssr/entry-server.js')
const page = await readFile('dist/index.html', 'utf8')
const slot = '<div id="root"></div>'
if (!page.includes(slot)) throw new Error('dist/index.html has no empty #root to fill')
await writeFile('dist/index.html', page.replace(slot, () => `<div id="root">${render()}</div>`))
await rm('dist-ssr', { recursive: true })
