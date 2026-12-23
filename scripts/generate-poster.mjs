// Kapı karekodu: npm i --no-save sharp qrcode && node scripts/generate-poster.mjs
import sharp from "sharp"
import QRCode from "qrcode"
import { fileURLToPath } from "url"
import { mascotSvg } from "../lib/mascot.mjs"

const URL_TO_SCAN = "https://mae-tuvalet.vercel.app/?gir=1"
const qr = (await QRCode.toString(URL_TO_SCAN, { type: "svg", margin: 0, errorCorrectionLevel: "Q" }))
  .replace("<svg ", '<svg x="270" y="650" width="700" height="700" ')

// A4, 150 dpi
const poster = `
<svg width="1240" height="1754" viewBox="0 0 1240 1754" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica, Arial, sans-serif" text-anchor="middle">
  <rect width="1240" height="1754" fill="#fff"/>
  <rect width="1240" height="24" fill="#4f46e5"/>
  <g transform="translate(620 230) scale(1.7) translate(-100 -110)">${mascotSvg(false)}</g>
  <text x="620" y="500" font-size="100" font-weight="bold" fill="#1e1b4b">Girerken okut</text>
  <text x="620" y="575" font-size="42" fill="#475569">Telefonunun kamerasını tut, “Dolu” olarak işaretlensin.</text>
  <rect x="230" y="610" width="780" height="780" rx="48" fill="none" stroke="#4f46e5" stroke-width="10"/>
  ${qr}
  <text x="620" y="1490" font-size="52" font-weight="bold" fill="#4f46e5">Çıkarken “Çıktım”a bas</text>
  <text x="620" y="1570" font-size="36" fill="#475569">Sadece bakmak için okutma, uygulamayı aç.</text>
  <text x="620" y="1680" font-size="34" fill="#94a3b8">Taharet · mae-tuvalet.vercel.app</text>
</svg>`

await sharp(Buffer.from(poster))
  .png()
  .withMetadata({ density: 150 })
  .toFile(fileURLToPath(new URL("../public/kapi-karekod.png", import.meta.url)))
console.log("generated public/kapi-karekod.png", URL_TO_SCAN)
