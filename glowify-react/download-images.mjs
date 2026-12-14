// GlowiFy ki saari product photos download karke public/images mein rakhta hai.
// Chalane ka tareeqa (glowify folder ke terminal mein):  node download-images.mjs

import { mkdir, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'

const A = 'https://www.figma.com/api/mcp/asset/'
const img = {
  vitC: 'aae72d4a-9ba6-4ba1-9c6d-3fe1262dd78b',
  niacin: '6c0399c8-b960-4d3b-a02a-594436ec5787',
  hyal: 'c2f12d17-2d0f-43b9-ab27-107a2d4a61a1',
  retinol: '77a0a43a-f65e-4f26-a76f-eb3a349ceafc',
  roseSerum: '71a5f23a-e731-484d-8115-01cd4247312c',
  dustFree: '217dc645-e85c-4204-a539-9c6bae43f7ae',
  roseGel: '957d1115-bd56-4fdf-8501-60bcfa9156d9',
  foaming: '310d3417-46f7-446f-a0f1-062f89307393',
  vitCWash: '26ae1c48-62d0-40b9-837d-062d64258006',
  cream: '2276bffa-eb03-4bc6-82cc-571bdeb90bdd',
  roseMoist: '2ff33ba8-ca6e-4dda-9eeb-6aa71de14f2e',
  gelMoist: '2f919b5c-1f34-448d-9a72-f4f07232a795',
  ceramide: 'cbb5fd15-f8ac-4470-a729-606a9798f4de',
  spf: '755d316f-19b8-437c-8f4e-d3e07e779c6a',
  night: 'd959e1e2-3fbb-4b88-b91c-dbc6d7829a0e',
  bCleanser: '7db92122-6164-4b1d-a0d1-3308821b4d12',
  bSerums: 'bf2e5f24-a533-4aeb-99b5-cd980a97c03e',
  bMoist: 'd47b803c-5d78-46fa-8f5b-5f5110e80018',
}

const files = {
  'vitamin-c-serum.jpg': img.vitC,
  'niacinamide-serum.jpg': img.niacin,
  'hyaluronic-serum.jpg': img.hyal,
  'retinol-serum.jpg': img.retinol,
  'rose-glow-serum.jpg': img.roseSerum,
  'dust-free-cleanser.jpg': img.dustFree,
  'rose-gel-cleanser.jpg': img.roseGel,
  'foaming-cleanser.jpg': img.foaming,
  'vitamin-c-facewash.jpg': img.vitCWash,
  'cream-cleanser.jpg': img.cream,
  'rose-moisturizer.jpg': img.roseMoist,
  'gel-moisturizer.jpg': img.gelMoist,
  'ceramide-cream.jpg': img.ceramide,
  'spf-moisturizer.jpg': img.spf,
  'night-cream.jpg': img.night,
  'banner-cleanser.jpg': img.bCleanser,
  'banner-serums.jpg': img.bSerums,
  'banner-moisturizer.jpg': img.bMoist,
  'hero.jpg': img.bSerums,
  'cat-cleanser.jpg': img.bCleanser,
  'cat-serums.jpg': img.roseSerum,
  'cat-moisturizer.jpg': img.bMoist,
  'login.jpg': img.roseGel,
}

const dir = join('public', 'images')
await mkdir(dir, { recursive: true })

const exists = async (p) => access(p).then(() => true, () => false)
const missing = []
for (const name of Object.keys(files)) if (!(await exists(join(dir, name)))) missing.push(name)
if (missing.length === 0) {
  console.log('Saari images pehle se maujood hain ✓')
  process.exit(0)
}
console.log(`${missing.length} images download ho rahi hain...\n`)

let ok = Object.keys(files).length - missing.length
for (const name of missing) {
  const id = files[name]
  try {
    const res = await fetch(A + id + '.jpg')
    if (!res.ok) throw new Error('HTTP ' + res.status)
    await writeFile(join(dir, name), Buffer.from(await res.arrayBuffer()))
    console.log('✓', name)
    ok++
  } catch (e) {
    console.log('✗', name, '-', e.message)
  }
}
console.log(`\n${ok} / ${Object.keys(files).length} images download ho gayi.`)
if (ok < Object.keys(files).length) {
  console.log('Kuch images nahi aayin. Unhein Figma se Export → JPG karke public/images mein isi naam se rakh dein.')
}
