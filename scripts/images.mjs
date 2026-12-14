import { mkdir, writeFile } from 'node:fs/promises'
import { photos } from '../src/data.js'
await mkdir('public/images', { recursive: true })
for (const [name, id] of Object.entries(photos)) {
  const res = await fetch(`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=75`)
  if (!res.ok) { console.log('Failed:', name, res.status); continue }
  await writeFile(`public/images/${name}.jpg`, Buffer.from(await res.arrayBuffer()))
  console.log('Saved', name)
}
