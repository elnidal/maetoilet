// Baloncuk karakterinin tek çizim kaynağı: uygulama içi (React) ve ikon üretimi ortak kullanır.
// Sınıflar (m-*) globals.css'teki hareketler için.

const INK = "#1e1b4b"
const LIMB = "#0284c7"

/** @param {boolean} busy */
export function mascotSvg(busy) {
  const id = busy ? "bubble-busy" : "bubble-free"
  const arms = busy
    ? `<path d="M36 116q4 34 42 36M164 116q-4 34-42 36"/>`
    : `<g class="m-arm-l"><path d="M38 112Q14 104 14 76"/></g><g class="m-arm-r"><path d="M162 112q24-8 24-36"/></g>`
  const face = busy
    ? `<g stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M62 86l24 13-24 13M138 86l-24 13 24 13M76 142q8-10 16 0t16 0 16 0"/>
      </g>
      <path class="m-sweat" d="M166 52q14 20 0 26-14-6 0-26z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>`
    : `<g class="m-eyes">
        <ellipse cx="76" cy="96" rx="19" ry="23" fill="#fff"/><ellipse cx="124" cy="96" rx="19" ry="23" fill="#fff"/>
        <circle cx="79" cy="100" r="12" fill="${INK}"/><circle cx="121" cy="100" r="12" fill="${INK}"/>
        <circle cx="84" cy="94" r="5" fill="#fff"/><circle cx="126" cy="94" r="5" fill="#fff"/>
        <circle cx="75" cy="106" r="2.5" fill="#fff"/><circle cx="117" cy="106" r="2.5" fill="#fff"/>
      </g>
      <path d="M60 66q14-12 30-5M110 61q16-7 30 5" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M74 128q26 8 52 0-4 30-26 30t-26-30z" fill="${INK}"/>
      <path d="M86 150q14-12 28 0-6 8-14 8t-14-8z" fill="#fb7185"/>`

  return `<defs><radialGradient id="${id}" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#f0fdff"/><stop offset="0.45" stop-color="#7dd3fc"/><stop offset="1" stop-color="#0ea5e9"/>
    </radialGradient></defs>
    <ellipse class="m-shadow" cx="100" cy="208" rx="50" ry="8" fill="#000" opacity="0.2"/>
    <g class="m-body">
      <g stroke="${LIMB}" stroke-width="10" stroke-linecap="round" fill="none">
        <path d="M82 168q-2 18-14 26M118 168q2 18 14 26"/>
      </g>
      <ellipse cx="65" cy="196" rx="13" ry="8" fill="${LIMB}"/><ellipse cx="135" cy="196" rx="13" ry="8" fill="${LIMB}"/>
      <path class="m-tuft" d="M94 40q-8-26 20-34-10 14 8 18-4 14-16 17z" fill="#38bdf8"/>
      <circle cx="100" cy="106" r="72" fill="url(#${id})"/>
      <circle cx="100" cy="106" r="70" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="3"/>
      <ellipse cx="62" cy="64" rx="17" ry="9" transform="rotate(-40 62 64)" fill="#fff" opacity="0.9"/>
      <circle cx="46" cy="88" r="4.5" fill="#fff" opacity="0.9"/>
      <path d="M150 140q-10 18-28 24" stroke="#fff" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" fill="none"/>
      <g fill="#fb7185" opacity="${busy ? 0.8 : 0.55}"><ellipse cx="52" cy="126" rx="11" ry="7"/><ellipse cx="148" cy="126" rx="11" ry="7"/></g>
      ${face}
      <g stroke="${LIMB}" stroke-width="10" stroke-linecap="round" fill="none">${arms}</g>
    </g>`
}
