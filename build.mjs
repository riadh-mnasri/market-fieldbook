import { copyFile, mkdir } from 'node:fs/promises'

const root = new URL('./', import.meta.url)
await mkdir(new URL('dist/icons/', root), { recursive: true })
const assets = [
  'index.html', 'style.css', 'app.js', 'content.js', 'models.js', 'practice.js', 'app.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
]
await Promise.all(assets.map(file =>
  copyFile(new URL(file, root), new URL('dist/' + file, root))
))
