import { copyFile, mkdir } from 'node:fs/promises'

const root = new URL('./', import.meta.url)
await mkdir(new URL('dist/', root), { recursive: true })
await Promise.all(['index.html', 'style.css', 'app.js', 'content.js', 'models.js'].map(file =>
  copyFile(new URL(file, root), new URL('dist/' + file, root))
))
