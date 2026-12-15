import { cp, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const destination = resolve(process.argv[2] ?? 'chrome-dist')
for (const site of ['google', 'claude']) {
  const target = resolve(destination, 'event-horizon-' + site)
  await mkdir(target, { recursive: true })
  await cp(new URL('./shared/', import.meta.url), target, { recursive: true })
  await cp(new URL('./' + site + '/', import.meta.url), target, { recursive: true })
  console.log(target)
}
