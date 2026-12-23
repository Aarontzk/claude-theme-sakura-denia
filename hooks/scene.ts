import type { Mood } from '../types'
import { FACE, FIGURE, GARDEN } from './art'

// The face is drawn over in its own units: 8 to one unit of the figure, from (140, 100).
const SKIN = '#fbc8d7'
const LASH = '#6a1f5e'

const stroke = (d: string, width: number, color = LASH): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const skin = (d: string): string => `<path d="${d}" fill="${SKIN}"/>`

const COVER_L = skin('M138 292Q230 246 330 244Q440 250 505 352Q440 398 330 396Q210 400 138 292Z')
const COVER_R = skin('M664 436Q690 396 780 384Q860 400 900 474Q870 520 812 526Q720 512 664 436Z')
const SHUT_L = COVER_L + stroke('M165 318Q310 420 480 356M205 348L186 368M250 372L238 394', 12)
const SHUT_R = COVER_R + stroke('M684 446Q750 526 872 486M838 502L850 522', 11)
const SMILE_L = COVER_L + stroke('M180 350Q330 220 470 366', 15)
const SMILE_R = COVER_R + stroke('M684 458Q780 366 866 494', 14)
// Upper lids, half down over her own eyes.
const LIDS =
  skin('M138 292Q230 246 330 244Q440 250 505 352Q400 306 320 306Q220 300 150 306Z') +
  stroke('M150 304Q220 300 320 306Q400 308 490 350', 13) +
  skin('M664 436Q690 396 780 384Q860 400 900 474Q800 428 740 428Q700 424 668 440Z') +
  stroke('M676 436Q700 424 740 430Q810 436 884 480', 12)
const BLINK = `<g class="shut">${SHUT_L}${SHUT_R}</g>`

const EYES: Record<Mood, string> = {
  idle: BLINK,
  thinking: BLINK,
  working: BLINK,
  happy: SMILE_L + SMILE_R,
  sad: SHUT_L + SHUT_R,
  shy: LIDS + BLINK,
  wink: SMILE_R,
}

/** A mouth in place of her own, tilted as her head is. */
const mouth = (shape: string): string =>
  `<g transform="translate(568 680) rotate(15)"><ellipse rx="98" ry="38" fill="${SKIN}"/>${shape}</g>`
const LIP = '#8c2f52'
const LAUGH = mouth(
  `<path d="M-62-22Q0-4 62-22Q58 52 0 54Q-58 52-62-22Z" fill="#a42a4c" stroke="${LIP}" stroke-width="8" stroke-linejoin="round"/><path d="M-34 36Q0 14 34 36Q18 50 0 50Q-20 50-34 36Z" fill="#f58aa0"/>`,
)

const MOUTH: Record<Mood, string> = {
  idle: mouth(stroke('M-62-10Q-10 26 60-2', 8, LIP)),
  thinking: mouth(stroke('M-30 4Q-8-14 12-2T40-6', 8, LIP)),
  working: mouth(stroke('M-40-6Q0 18 42-6', 8, LIP)),
  happy: LAUGH,
  sad: mouth(stroke('M-44 16Q0-24 44 14', 9, LIP)),
  shy: mouth(stroke('M-40-6Q-20 20 0-4Q20 20 40-8', 8, LIP)),
  wink: LAUGH,
}

const BROW = '#96407f'
const BROWS: Record<Mood, string> = {
  idle: '',
  thinking: stroke('M250 196Q340 150 440 196M700 320Q780 300 850 352', 11, BROW),
  working: stroke('M246 190Q344 158 446 216M696 316Q776 302 856 344', 11, BROW),
  happy: stroke('M250 180Q350 136 450 200M710 304Q790 290 862 346', 10, BROW),
  sad: stroke('M236 228Q330 208 436 172M706 288Q776 322 860 380', 11, BROW),
  shy: stroke('M240 212Q340 184 440 184M706 300Q780 314 856 366', 10, BROW),
  wink: stroke('M250 184Q350 140 450 202M710 312Q790 300 862 356', 10, BROW),
}

const BLUSH: Record<Mood, number> = { idle: 0, thinking: 0, working: 0, happy: 0.8, sad: 0.35, shy: 1, wink: 0.7 }

const heart = (x: number, y: number, s: number, cls: string): string =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 8C-22-10-12-26 0-14C12-26 22-10 0 8Z" fill="#ff6f9f" stroke="#fff" stroke-width="2"/></g>`
const star = (x: number, y: number, s: number, cls: string): string =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0-16Q2-2 16 0Q2 2 0 16Q-2 2-16 0Q-2-2 0-16Z" fill="#8fd8ff" stroke="#fff" stroke-width="1.5"/></g>`


const EXTRA: Record<Mood, string> = {
  idle: '',
  thinking:
    '<g fill="#fff" stroke="#c779a6" stroke-width="2.5"><circle class="pop" cx="296" cy="20" r="5"/><circle class="pop b" cx="302" cy="0" r="8"/><ellipse class="pop c" cx="282" cy="-46" rx="40" ry="26"/></g><g class="pop c" fill="#d9609a"><circle cx="266" cy="-46" r="5"/><circle cx="282" cy="-46" r="5"/><circle cx="298" cy="-46" r="5"/></g>',
  working: star(300, 16, 1.3, 'pop') + star(272, -24, 0.9, 'pop b') + star(130, 4, 0.8, 'pop c') + star(54, 56, 1, 'pop b'),
  happy: heart(308, 36, 1.4, 'pop') + heart(288, -14, 1.8, 'pop b') + heart(130, 8, 1, 'pop c') + heart(54, 54, 1.2, 'pop c'),
  sad: '<path class="drip" d="M185 151Q193 163 185 168Q177 163 185 151Z" fill="#9fdcff" stroke="#5a9fd0" stroke-width="1.2"/>',
  shy: heart(300, 14, 1.4, 'pop b'),
  wink: star(306, 34, 1.2, 'pop') + heart(286, -12, 1.7, 'pop b'),
}

const DEFS = `<defs>
<radialGradient id="bl"><stop offset="0" stop-color="#ff5f86" stop-opacity=".75"/><stop offset="1" stop-color="#ff5f86" stop-opacity="0"/></radialGradient>
<path id="petal" d="M0 14C-14 4-12-12-4-14L0-9L4-14C12-12 14 4 0 14Z"/>
</defs>`

// Every animation ends: one that never does keeps the window repainting.
const STYLE = `<style>
.veil{fill:#ffd6e6;opacity:.12}.petal{fill:#ffb3cd}
@media (prefers-color-scheme:dark){.veil{fill:#1a0d24;opacity:.3}.petal{fill:#f59bbb}}
.art{fill:currentColor;stroke:currentColor;fill-rule:evenodd}.art path{fill:currentColor;stroke:currentColor}
.art .rim{color:#ffe6f2;stroke-width:4;stroke-linejoin:round}
.place{transform:translate(165px,279px) scale(1.15)}@media (max-aspect-ratio:1/1){.place{transform:translate(0px,598px) scale(.56)}}
.shut{opacity:0;animation:shut 4s linear 2}@keyframes shut{0%,95.9%{opacity:0}96%,98.9%{opacity:1}99%,100%{opacity:0}}
.pop{transform-box:fill-box;transform-origin:center;animation:pop 2s ease-in-out 2}.b{animation-delay:-1s}.c{animation-delay:-2s}@keyframes pop{0%,100%{transform:scale(.8);opacity:.75}50%{transform:scale(1.1);opacity:1}}
.drip{animation:drip 3s ease-in 2}@keyframes drip{0%,30%{transform:translateY(0);opacity:1}90%,100%{transform:translateY(22px);opacity:0}}
</style>`

// Hanging wisteria: each strand is one dotted line.
const WISTERIA = ['#8f6cc4', '#b98be0', '#e3b4ec']
  .map((color, c) => {
    let d = ''

    for (let i = 0; i < 34; i++) {
      const x = (i * 211 + c * 67) % 1600
      const top = (i * 97 + c * 41) % 190
      const long = 60 + ((i * 53 + c * 29) % 170) * (x > 760 ? 1.5 : 0.8)
      d += `M${x} ${top}v${Math.round(long)}`
    }

    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${7 - c}" stroke-linecap="round" stroke-dasharray="1 ${9 - c}" opacity=".6"/>`
  })
  .join('')

const PETALS = Array.from({ length: 7 }, (_, i) => {
  const x = (i * 397 + 60) % 1600
  const y = (i * 233 + 90) % 900

  return `<use href="#petal" class="petal" transform="translate(${x} ${y}) rotate(${(i * 67) % 360}) scale(${(0.7 + ((i * 7) % 6) / 8).toFixed(2)})"/>`
}).join('')


/** The whole picture for a mood. Pinned bottom left, so narrow windows crop its right. */
export function scene(mood: Mood): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMax slice">${STYLE}${DEFS}
<g class="art" transform="scale(2.5)">${GARDEN}</g>${WISTERIA}<rect class="veil" width="1600" height="900"/>
<g class="place"><g><g class="art" transform="scale(.83333)">${FIGURE}</g><g class="art" transform="translate(140 100) scale(.4)">${FACE}</g>
<g transform="translate(140 100) scale(.125)"><g opacity="${BLUSH[mood]}"><ellipse cx="330" cy="470" rx="110" ry="60" fill="url(#bl)"/><ellipse cx="740" cy="575" rx="85" ry="55" fill="url(#bl)"/></g>${EYES[mood]}${MOUTH[mood]}${BROWS[mood]}</g>${EXTRA[mood]}</g></g>${PETALS}</svg>`
}
