// İkonları yeniden üretmek için: npm i --no-save sharp && node scripts/generate-icons.mjs
import sharp from "sharp"
import { mkdirSync } from "fs"
import { fileURLToPath } from "url"
import { mascotSvg } from "../lib/mascot.mjs"

const outDir = new URL("../public/icons/", import.meta.url)
mkdirSync(outDir, { recursive: true })

/** scale: karakterin kare içindeki oranı. rx: köşe yuvarlaklığı. */
const icon = (scale, rx) => `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#a855f7"/><stop offset="1" stop-color="#4338ca"/>
  </linearGradient></defs>
  <rect width="512" height="512" rx="${rx}" fill="url(#bg)"/>
  <g fill="#fff" fill-opacity="0.16">
    <circle cx="82" cy="112" r="34"/><circle cx="436" cy="84" r="20"/><circle cx="452" cy="380" r="30"/><circle cx="66" cy="404" r="16"/>
  </g>
  <g transform="translate(256 260) scale(${scale}) translate(-100 -104)">${mascotSvg(false)}</g>
</svg>`

const targets = [
  { name: "icon-192.png", size: 192, svg: icon(2.15, 112) },
  { name: "icon-512.png", size: 512, svg: icon(2.15, 112) },
  { name: "apple-touch-icon.png", size: 180, svg: icon(2.15, 0) },
  { name: "icon-maskable-512.png", size: 512, svg: icon(1.7, 0) },
]

for (const t of targets) {
  await sharp(Buffer.from(t.svg)).resize(t.size, t.size).png().toFile(fileURLToPath(new URL(t.name, outDir)))
  console.log("generated", t.name)
}
