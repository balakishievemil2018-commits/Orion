import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcRoot = join(root, 'photo')
const destRoot = join(root, 'public', 'photos')

function copyDir(srcName, destName) {
  const from = join(srcRoot, srcName)
  const to = join(destRoot, destName)
  if (!existsSync(from)) return []
  mkdirSync(to, { recursive: true })
  const files = readdirSync(from).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  const urls = []
  for (const file of files) {
    cpSync(join(from, file), join(to, file))
    urls.push(`/photos/${destName}/${encodeURIComponent(file)}`)
  }
  return urls
}

if (existsSync(destRoot)) rmSync(destRoot, { recursive: true, force: true })
mkdirSync(destRoot, { recursive: true })

const portfolio = copyDir('examples', 'portfolio')
const hero = copyDir('head block', 'hero')
const process = copyDir('kak mi rabotaev', 'process')

const servicesSrc = join(srcRoot, 'виды работ')
const servicesDest = join(destRoot, 'services')
const services = []

if (existsSync(servicesSrc)) {
  mkdirSync(servicesDest, { recursive: true })
  const serviceFiles = readdirSync(servicesSrc).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  for (const file of serviceFiles) {
    cpSync(join(servicesSrc, file), join(servicesDest, file))
    services.push({
      title: file.replace(extname(file), ''),
      src: `/photos/services/${file}`,
    })
  }
}

const media = {
  hero: hero[0] || '',
  process: process[0] || '',
  portfolio: portfolio.map((src) => ({ src, className: '' })),
  services,
}

// masonry spans for portfolio
if (media.portfolio[0]) media.portfolio[0].className = 'lg:row-span-2'
if (media.portfolio[3]) media.portfolio[3].className = 'sm:col-span-2'

const out = `// Автогенерация: npm run sync:photos
export const MEDIA = ${JSON.stringify(media, null, 2)}
`

mkdirSync(join(root, 'src', 'data'), { recursive: true })
writeFileSync(join(root, 'src', 'data', 'media.js'), out)
console.log(`Synced ${portfolio.length} portfolio, ${services.length} services photos → public/photos/`)
