import { useId } from 'react'
import { sceneLabel } from '../lib/sale.js'

/**
 * Illustrated photo placeholders. No external image files: every card is drawn
 * with SVG so the grid stays crisp and never shows a broken link.
 * `variant` rotates palette + framing so an item can have 2–4 "photos".
 */

const PALETTES = [
  { bg1: '#f7f0e5', bg2: '#eee0cb', ink: '#3a3128', accent: '#c2683f', soft: '#e6d3b6' },
  { bg1: '#eaf1ee', bg2: '#dbe8e2', ink: '#2f3a35', accent: '#4f8a76', soft: '#cfe0d8' },
  { bg1: '#eef0f7', bg2: '#e0e4f0', ink: '#33384a', accent: '#5f6f9c', soft: '#d5dbec' },
  { bg1: '#f8f1e6', bg2: '#f0e3ce', ink: '#3d3327', accent: '#a8763e', soft: '#e8d6ba' },
  { bg1: '#f4eff5', bg2: '#e8dff0', ink: '#3b3243', accent: '#8a68a6', soft: '#e0d3ea' },
]

const VARIANTS = [
  { scale: 1, dx: 0, dy: 0, flip: false },
  { scale: 1.07, dx: -5, dy: -2, flip: true },
  { scale: 1.04, dx: 5, dy: 2, flip: false },
  { scale: 0.96, dx: -3, dy: 4, flip: true },
  { scale: 1.08, dx: 2, dy: -1, flip: false },
]

const GROUND = 236

export default function ItemArt({ art = 'box', variant = 0, frame = true, className = '' }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')
  const p = PALETTES[Math.abs(variant) % PALETTES.length]
  const v = frame ? VARIANTS[Math.abs(variant) % VARIANTS.length] : VARIANTS[0]
  const Scene = SCENES[art] || SCENES.box

  const transform = `translate(${200 + v.dx} ${GROUND + v.dy}) scale(${v.flip ? -v.scale : v.scale} ${v.scale}) translate(-200 -${GROUND})`

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`${sceneLabel[art] || '물건'} 일러스트`}
    >
      <defs>
        <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor={p.bg1} />
          <stop offset="1" stopColor={p.bg2} />
        </linearGradient>
        <linearGradient id={`sheen${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill={`url(#bg${uid})`} />
      <circle cx="324" cy="52" r="86" fill={p.accent} opacity="0.1" />
      <circle cx="402" cy="196" r="70" fill={p.accent} opacity="0.06" />
      <rect x="0" y={GROUND} width="400" height={300 - GROUND} fill={p.soft} opacity="0.5" />
      <line x1="0" y1={GROUND} x2="400" y2={GROUND} stroke={p.ink} strokeWidth="1.5" opacity="0.12" />

      <g transform={transform}>
        <Scene p={p} sheen={`url(#sheen${uid})`} />
      </g>
    </svg>
  )
}

const stroke = (p, w = 4) => ({
  stroke: p.ink,
  strokeWidth: w,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
  fill: 'none',
})

/* ------------------------------------------------------------------ scenes */

function Car({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 4} rx="146" ry="10" fill={p.ink} opacity="0.1" />

      {/* body */}
      <path
        d="M68 204c0-18 12-28 28-31l42-6 34-34c8-8 16-11 27-11h54c11 0 19 3 27 11l32 34 40 6c16 3 28 13 28 31v10c0 7-5 12-12 12H80c-7 0-12-5-12-12z"
        fill={p.accent}
        fillOpacity="0.88"
        {...stroke(p, 4)}
      />

      {/* glass */}
      <path d="M160 158l30-30c4-4 8-6 14-6h26v36z" fill="#ffffff" fillOpacity="0.62" {...stroke(p, 3)} />
      <path d="M242 122h24c6 0 10 2 14 6l26 30h-64z" fill="#ffffff" fillOpacity="0.62" {...stroke(p, 3)} />

      {/* doors + handle */}
      <path d="M238 124v80" {...stroke(p, 2.5)} opacity="0.28" />
      <path d="M248 168h18" {...stroke(p, 5)} opacity="0.45" />
      <path d="M150 172h18" {...stroke(p, 5)} opacity="0.45" />

      {/* lights + grille */}
      <path d="M330 172h10c4 0 7 3 7 7v6h-17z" fill="#fff8ec" stroke={p.ink} strokeWidth="3" />
      <rect x="78" y="176" width="11" height="14" rx="4" fill={p.ink} opacity="0.45" />
      <path d="M344 196h14" {...stroke(p, 4)} opacity="0.5" />
      <path d="M344 206h14" {...stroke(p, 4)} opacity="0.35" />

      {/* wheels */}
      {[128, 300].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="212" r="31" fill={p.ink} />
          <circle cx={cx} cy="212" r="15" fill={p.bg1} stroke={p.ink} strokeWidth="3" />
          <circle cx={cx} cy="212" r="4" fill={p.ink} opacity="0.6" />
        </g>
      ))}
    </g>
  )
}

function Dining({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 2} rx="150" ry="9" fill={p.ink} opacity="0.1" />

      {/* pendant lamp */}
      <path d="M200 8v44" {...stroke(p, 2)} opacity="0.35" />
      <path d="M176 56h48l-16 26h-16z" fill={p.accent} fillOpacity="0.9" {...stroke(p, 3.5)} />
      <circle cx="200" cy="88" r="5" fill="#ffd9a2" />

      {/* chairs */}
      <g>
        <rect x="42" y="140" width="9" height="66" rx="4" fill={p.accent} fillOpacity="0.55" stroke={p.ink} strokeWidth="3" />
        <rect x="42" y="192" width="46" height="9" rx="4" fill={p.accent} fillOpacity="0.75" stroke={p.ink} strokeWidth="3" />
        <path d="M50 201v30M86 201v30" {...stroke(p, 3)} opacity="0.75" />
      </g>
      <g>
        <rect x="349" y="140" width="9" height="66" rx="4" fill={p.accent} fillOpacity="0.55" stroke={p.ink} strokeWidth="3" />
        <rect x="312" y="192" width="46" height="9" rx="4" fill={p.accent} fillOpacity="0.75" stroke={p.ink} strokeWidth="3" />
        <path d="M320 201v30M356 201v30" {...stroke(p, 3)} opacity="0.75" />
      </g>

      {/* table */}
      <rect x="72" y="170" width="256" height="14" rx="5" fill={p.accent} fillOpacity="0.85" stroke={p.ink} strokeWidth="4" />
      <path d="M96 184v48M304 184v48" {...stroke(p, 4)} />
      <path d="M96 216h208" {...stroke(p, 2.5)} opacity="0.3" />

      {/* vase + flowers */}
      <path d="M190 170c-2-8 2-14 10-14s12 6 10 14l-3 12h-14z" fill={p.bg1} stroke={p.ink} strokeWidth="3" />
      <path d="M200 156c-2-14 0-22 6-28M200 158c-6-10-14-12-20-12M202 158c6-8 14-10 18-8" {...stroke(p, 2.5)} opacity="0.7" />
      <circle cx="207" cy="124" r="4" fill={p.accent} />
      <circle cx="180" cy="146" r="3.5" fill={p.accent} opacity="0.8" />
      <circle cx="220" cy="150" r="3.5" fill={p.accent} opacity="0.8" />

      {/* plates */}
      <ellipse cx="132" cy="170" rx="26" ry="6" fill="#fffaf2" stroke={p.ink} strokeWidth="2.5" />
      <ellipse cx="270" cy="170" rx="26" ry="6" fill="#fffaf2" stroke={p.ink} strokeWidth="2.5" />
    </g>
  )
}

function Bed({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="150" ry="9" fill={p.ink} opacity="0.1" />

      {/* headboard */}
      <rect x="64" y="100" width="272" height="66" rx="14" fill={p.accent} fillOpacity="0.32" stroke={p.ink} strokeWidth="4" />
      <path d="M88 116h224" {...stroke(p, 2)} opacity="0.18" />

      {/* pillows */}
      <rect x="92" y="146" width="70" height="26" rx="11" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />
      <rect x="168" y="142" width="70" height="26" rx="11" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />

      {/* mattress */}
      <rect x="76" y="164" width="248" height="34" rx="12" fill="#fffaf3" stroke={p.ink} strokeWidth="4" />
      <path d="M96 180h208" {...stroke(p, 2)} opacity="0.14" />

      {/* duvet */}
      <path
        d="M204 166h108c6 0 10 4 10 10v14c0 6-4 8-10 8H204c-6 0-8-3-8-8v-16c0-5 3-8 8-8z"
        fill={p.soft}
        stroke={p.ink}
        strokeWidth="3"
      />
      <path d="M228 166v32M268 166v32" {...stroke(p, 2)} opacity="0.2" />

      {/* base + legs */}
      <rect x="84" y="198" width="232" height="18" rx="5" fill={p.accent} fillOpacity="0.55" stroke={p.ink} strokeWidth="3.5" />
      <path d="M96 216v18M304 216v18" {...stroke(p, 4)} />

      {/* nightstand + lamp */}
      <rect x="330" y="176" width="52" height="58" rx="6" fill={p.bg1} stroke={p.ink} strokeWidth="3.5" />
      <path d="M330 200h52" {...stroke(p, 2.5)} opacity="0.5" />
      <path d="M356 176v-16" {...stroke(p, 3)} />
      <path d="M342 160l14-18 14 18z" fill={p.accent} fillOpacity="0.75" stroke={p.ink} strokeWidth="3" />
    </g>
  )
}

function Desk({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="140" ry="8" fill={p.ink} opacity="0.1" />

      {/* monitor */}
      <rect x="148" y="88" width="112" height="72" rx="7" fill="#fffaf3" stroke={p.ink} strokeWidth="4" />
      <path d="M164 112h58M164 126h40M164 140h24" {...stroke(p, 3)} opacity="0.28" />
      <path d="M204 160v18" {...stroke(p, 4)} />
      <ellipse cx="204" cy="180" rx="26" ry="5" fill={p.ink} opacity="0.15" />

      {/* desk top */}
      <rect x="56" y="180" width="288" height="11" rx="4" fill={p.accent} fillOpacity="0.85" stroke={p.ink} strokeWidth="4" />
      <path d="M78 191v42M322 191v42" {...stroke(p, 4)} />
      <path d="M78 214h244" {...stroke(p, 2)} opacity="0.25" />

      {/* keyboard + mouse + mug */}
      <rect x="162" y="170" width="66" height="8" rx="3" fill={p.ink} opacity="0.55" />
      <circle cx="244" cy="174" r="5" fill={p.ink} opacity="0.45" />
      <path d="M110 180v-11h16v11z" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />

      {/* lamp */}
      <path d="M312 180v-46" {...stroke(p, 3.5)} />
      <path d="M312 134c0-16-14-22-30-22" {...stroke(p, 3.5)} />
      <path d="M266 112h34l-8 20h-18z" fill={p.accent} fillOpacity="0.8" stroke={p.ink} strokeWidth="3" />
      <path d="M292 180h40" {...stroke(p, 4)} />

      {/* chair back */}
      <rect x="120" y="196" width="66" height="26" rx="8" fill={p.accent} fillOpacity="0.4" stroke={p.ink} strokeWidth="3.5" />
      <path d="M134 222v12M172 222v12" {...stroke(p, 3)} opacity="0.6" />
    </g>
  )
}

function Kitchen({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 2} rx="150" ry="8" fill={p.ink} opacity="0.08" />

      {/* shelf */}
      <path d="M56 128h288" {...stroke(p, 5)} />
      <path d="M84 128v14M316 128v14" {...stroke(p, 3)} opacity="0.4" />

      {/* pot on shelf */}
      <path d="M104 128v-26h64v26" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="3.5" />
      <path d="M120 102v-6h32v6" {...stroke(p, 3)} opacity="0.6" />
      <path d="M96 116h8M168 116h8" {...stroke(p, 3.5)} opacity="0.65" />
      <path d="M212 128v-18a10 10 0 0 1 20 0v18" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />

      {/* hanging pan */}
      <circle cx="278" cy="104" r="22" fill={p.accent} fillOpacity="0.35" stroke={p.ink} strokeWidth="3.5" />
      <path d="M299 104h18" {...stroke(p, 4)} />

      {/* jars */}
      <rect x="320" y="86" width="22" height="42" rx="4" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />
      <rect x="320" y="86" width="22" height="9" rx="3" fill={p.soft} stroke={p.ink} strokeWidth="2.5" />

      {/* counter */}
      <path d="M36 214h328" {...stroke(p, 5)} />
      <path d="M36 214v22M364 214v22" {...stroke(p, 3)} opacity="0.35" />

      {/* bowls stack */}
      <path d="M74 214c0-8 10-13 22-13s22 5 22 13z" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />
      <path d="M78 200c0-7 8-11 18-11s18 4 18 11z" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />
      <path d="M82 187c0-6 6-9 14-9s14 3 14 9z" fill="#fffaf3" stroke={p.ink} strokeWidth="3" />

      {/* cutting board */}
      <rect x="236" y="158" width="44" height="56" rx="8" transform="rotate(6 258 186)" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
      <path d="M248 170l14 22" {...stroke(p, 2.5)} opacity="0.3" />

      {/* kettle */}
      <path d="M170 214v-20h34v20z" fill={p.accent} fillOpacity="0.8" stroke={p.ink} strokeWidth="3.5" />
      <path d="M204 198c8 0 10 8 10 16" {...stroke(p, 3)} />
      <path d="M176 194h22" {...stroke(p, 3)} />
    </g>
  )
}

function Kids({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="146" ry="8" fill={p.ink} opacity="0.1" />

      {/* high chair */}
      <rect x="150" y="104" width="88" height="56" rx="12" fill={p.accent} fillOpacity="0.45" stroke={p.ink} strokeWidth="4" />
      <path d="M176 118h36M176 134h24" {...stroke(p, 2.5)} opacity="0.25" />
      <rect x="132" y="158" width="124" height="11" rx="5" fill={p.accent} fillOpacity="0.85" stroke={p.ink} strokeWidth="3.5" />
      <rect x="150" y="168" width="88" height="30" rx="8" fill={p.bg1} stroke={p.ink} strokeWidth="3.5" />
      <path d="M158 198l-14 34M230 198l14 34M186 200v32M202 200v32" {...stroke(p, 3.5)} />
      <path d="M128 168v-22h14" {...stroke(p, 3)} opacity="0.5" />

      {/* blocks */}
      <rect x="72" y="196" width="34" height="34" rx="5" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
      <rect x="106" y="208" width="30" height="22" rx="5" fill="#fffaf3" stroke={p.ink} strokeWidth="3.5" />
      <rect x="86" y="176" width="28" height="20" rx="5" fill={p.accent} fillOpacity="0.55" stroke={p.ink} strokeWidth="3.5" />
      <path d="M96 190h8M114 216h14" {...stroke(p, 2.5)} opacity="0.4" />

      {/* ball */}
      <circle cx="300" cy="212" r="24" fill={p.accent} fillOpacity="0.75" stroke={p.ink} strokeWidth="3.5" />
      <path d="M282 200c10 12 12 26 6 36M318 200c-10 12-12 26-6 36" {...stroke(p, 2.5)} opacity="0.4" />
    </g>
  )
}

function Tv({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 4} rx="140" ry="8" fill={p.ink} opacity="0.12" />

      {/* curved screen */}
      <path
        d="M86 78h228c8 0 12 4 12 12v112c0 8-4 12-12 12H86c-8 0-12-4-12-12V90c0-8 4-12 12-12z"
        fill={p.ink}
        fillOpacity="0.92"
        stroke={p.ink}
        strokeWidth="4"
      />
      <path d="M92 88h216" {...stroke(p, 2)} opacity="0.15" />
      <path d="M100 96v96c26 12 58 14 100 14s74-2 100-14V96" {...stroke(p, 2)} opacity="0.18" />
      <path d="M150 140l40-22v44z" fill="#ffffff" fillOpacity="0.22" stroke="none" />
      <path d="M206 128h60M206 146h40" {...stroke(p, 2.5)} opacity="0.18" />

      {/* stand */}
      <path d="M186 214h28l6 16h-40z" fill={p.soft} stroke={p.ink} strokeWidth="3" />
      <path d="M148 232h104" {...stroke(p, 5)} />
    </g>
  )
}

function Rug({ p }) {
  return (
    <g>
      {/* plant */}
      <path d="M286 232v-38" {...stroke(p, 4)} />
      <path d="M286 200c-20-4-28-18-26-34 18 2 28 14 26 34z" fill={p.accent} fillOpacity="0.6" stroke={p.ink} strokeWidth="3" />
      <path d="M286 204c20-6 26-20 22-36-18 4-26 16-22 36z" fill={p.accent} fillOpacity="0.4" stroke={p.ink} strokeWidth="3" />
      <path d="M286 190c-4-18 2-30 14-38" {...stroke(p, 3)} opacity="0.55" />
      <path d="M262 232h48l-6 34h-36z" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />

      {/* rug */}
      <path d="M56 252l32-52h236l32 52z" fill={p.bg1} stroke={p.ink} strokeWidth="4" />
      <path d="M84 240l22-34h188l22 34z" fill={p.soft} stroke={p.ink} strokeWidth="2.5" opacity="0.75" />
      <path d="M112 228l14-16h148l14 16z" fill={p.accent} fillOpacity="0.28" stroke={p.ink} strokeWidth="2" opacity="0.8" />
      <path d="M40 252h320" {...stroke(p, 2)} opacity="0.2" />

      {/* small table lamp shadow object */}
      <circle cx="96" cy="176" r="3" fill={p.ink} opacity="0.15" />
    </g>
  )
}

function Box({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="120" ry="8" fill={p.ink} opacity="0.1" />
      <path d="M120 150l84-26 84 26v82H120z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
      <path d="M120 150l84 26 84-26M204 176v82" {...stroke(p, 3.5)} />
      <path d="M120 150v82M288 150v82" {...stroke(p, 3.5)} opacity="0.5" />
      <rect x="188" y="140" width="32" height="34" rx="4" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="3" />
      <path d="M150 196h34" {...stroke(p, 2.5)} opacity="0.3" />
    </g>
  )
}

function Lamp({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="96" ry="8" fill={p.ink} opacity="0.1" />
      <path d="M200 232v-74" {...stroke(p, 5)} />
      <ellipse cx="200" cy="232" rx="42" ry="8" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="3.5" />
      <path d="M152 158l24-74h48l24 74z" fill={p.accent} fillOpacity="0.32" stroke={p.ink} strokeWidth="4" />
      <path d="M164 132h72" {...stroke(p, 2.5)} opacity="0.25" />
      <circle cx="200" cy="98" r="9" fill="#ffe2ab" />
      <path d="M200 70v-8" {...stroke(p, 3)} opacity="0.4" />
      <path d="M120 232h-26M280 232h26" {...stroke(p, 3)} opacity="0.25" />
    </g>
  )
}

function Piano({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="150" ry="9" fill={p.ink} opacity="0.1" />
      {/* lid */}
      <path d="M84 104h232l-8 24H92z" fill={p.accent} fillOpacity="0.55" stroke={p.ink} strokeWidth="4" />
      {/* body */}
      <path d="M92 128h216v72H92z" fill={p.accent} fillOpacity="0.3" stroke={p.ink} strokeWidth="4" />
      {/* keyboard */}
      <rect x="86" y="176" width="228" height="26" rx="4" fill="#fffaf3" stroke={p.ink} strokeWidth="4" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${102 + i * 16} 176v26`} {...stroke(p, 2)} opacity="0.35" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={`b${i}`} x={108 + i * 16} y="192" width="6" height="10" fill={p.ink} opacity="0.75" />
      ))}
      {/* legs + pedal box */}
      <path d="M110 202v30M290 202v30M188 202v30" {...stroke(p, 4)} />
      <path d="M170 232h44" {...stroke(p, 5)} />
    </g>
  )
}

function Bike({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="140" ry="8" fill={p.ink} opacity="0.1" />
      <circle cx="126" cy="196" r="42" fill="none" stroke={p.ink} strokeWidth="5" />
      <circle cx="284" cy="196" r="42" fill="none" stroke={p.ink} strokeWidth="5" />
      <circle cx="126" cy="196" r="6" fill={p.accent} />
      <circle cx="284" cy="196" r="6" fill={p.accent} />
      {/* frame */}
      <path
        d="M126 196l44-56h52l-16 56zM170 140l62 56M232 140l52 56M284 196l-24-64"
        {...stroke(p, 5)}
      />
      {/* seat + handlebar */}
      <path d="M166 140l-16-10" {...stroke(p, 5)} />
      <path d="M258 132h30" {...stroke(p, 5)} />
      <path d="M232 140v-12h24" {...stroke(p, 4)} />
      {/* pedals */}
      <circle cx="210" cy="196" r="12" fill={p.accent} fillOpacity="0.3" stroke={p.ink} strokeWidth="3.5" />
      <path d="M210 196h26M210 196h-26" {...stroke(p, 3)} opacity="0.5" />
    </g>
  )
}

function Books({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="140" ry="8" fill={p.ink} opacity="0.1" />
      {/* shelf */}
      <path d="M64 232V96h272v136" fill="none" {...stroke(p, 4)} />
      <path d="M64 150h272M64 196h272" {...stroke(p, 3.5)} opacity="0.7" />
      {/* top row books */}
      {[
        [84, 't', 16],
        [104, 'a', 20],
        [128, 'c', 12],
        [144, 't', 18],
        [166, 'a', 14],
        [220, 'c', 22],
        [246, 't', 14],
        [264, 'a', 18],
      ].map(([x, h, w], i) => (
        <rect
          key={i}
          x={x}
          y={150 - (h === 't' ? 46 : h === 'a' ? 38 : 30)}
          width={w}
          height={h === 't' ? 46 : h === 'a' ? 38 : 30}
          rx="2"
          fill={i % 3 === 0 ? p.accent : p.soft}
          fillOpacity={i % 2 ? 0.75 : 0.45}
          stroke={p.ink}
          strokeWidth="2.5"
        />
      ))}
      {/* leaning book */}
      <rect
        x="300"
        y="118"
        width="12"
        height="32"
        rx="2"
        transform="rotate(12 306 134)"
        fill={p.accent}
        fillOpacity="0.5"
        stroke={p.ink}
        strokeWidth="2.5"
      />
      {/* middle row: stacked books */}
      <rect x="86" y="176" width="96" height="12" rx="3" fill={p.accent} fillOpacity="0.45" stroke={p.ink} strokeWidth="2.5" />
      <rect x="80" y="188" width="108" height="10" rx="3" fill={p.soft} stroke={p.ink} strokeWidth="2.5" />
      <rect x="94" y="166" width="80" height="10" rx="3" fill={p.accent} fillOpacity="0.3" stroke={p.ink} strokeWidth="2.5" />
      {/* plant on shelf */}
      <path d="M266 176h34l-5 20h-24z" fill={p.soft} stroke={p.ink} strokeWidth="3" />
      <path d="M283 176c-2-12 2-20 10-24M283 174c-6-8-14-10-18-8" {...stroke(p, 3)} opacity="0.6" />
      <circle cx="294" cy="150" r="4" fill={p.accent} opacity="0.7" />
    </g>
  )
}


function Golf({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="120" ry="8" fill={p.ink} opacity="0.1" />
      {/* bag */}
      <path d="M158 150h64l-6 82h-52z" fill={p.accent} fillOpacity="0.3" stroke={p.ink} strokeWidth="4" />
      <path d="M158 172h64" {...stroke(p, 2.5)} opacity="0.3" />
      <path d="M174 232v8M206 232v8" {...stroke(p, 3)} opacity="0.4" />
      {/* clubs */}
      <path d="M168 150l-8-58M182 150l-2-66M196 150l6-62M212 150l14-54" {...stroke(p, 3.5)} />
      <path d="M156 92l12-6 4 10-12 4z" fill={p.ink} opacity="0.75" />
      <path d="M178 84l12-2 2 10-12 2z" fill={p.ink} opacity="0.6" />
      <path d="M200 88l12 2-2 10-12-2z" fill={p.ink} opacity="0.75" />
      <path d="M224 96l12 6-6 9-10-6z" fill={p.ink} opacity="0.6" />
      {/* ball */}
      <circle cx="286" cy="224" r="10" fill="#fffdf8" stroke={p.ink} strokeWidth="3" />
      <path d="M282 220h.01M290 222h.01M284 228h.01" {...stroke(p, 2)} opacity="0.4" />
    </g>
  )
}

function Printer({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="120" ry="8" fill={p.ink} opacity="0.1" />
      {/* paper out */}
      <path d="M150 196h100v-30H150z" fill="#fffdf8" stroke={p.ink} strokeWidth="3.5" />
      <path d="M164 178h56M164 186h72" {...stroke(p, 2)} opacity="0.25" />
      {/* body */}
      <path d="M120 196h160v34H120z" fill={p.accent} fillOpacity="0.35" stroke={p.ink} strokeWidth="4" />
      <path d="M136 206h54v12h-54z" fill={p.bg1} stroke={p.ink} strokeWidth="2.5" />
      <circle cx="248" cy="212" r="6" fill={p.accent} fillOpacity="0.6" stroke={p.ink} strokeWidth="2.5" />
      <path d="M240 226h26" {...stroke(p, 2.5)} opacity="0.35" />
      {/* top tray */}
      <path d="M138 196v-18h124v18" fill={p.bg1} fillOpacity="0.6" stroke={p.ink} strokeWidth="3.5" />
      <path d="M150 178v-14h96v14" fill="#fffdf8" stroke={p.ink} strokeWidth="3" />
    </g>
  )
}

function Iron({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="130" ry="8" fill={p.ink} opacity="0.1" />
      {/* board */}
      <path d="M70 176h190l70 40H96z" fill={p.accent} fillOpacity="0.32" stroke={p.ink} strokeWidth="4" />
      <path d="M96 216v16M300 216l12 16M200 216v16" {...stroke(p, 4)} />
      {/* iron */}
      <path
        d="M120 168c0-14 8-22 22-24l66-8c14-2 24 6 26 18l4 16c1 6-3 10-9 10H128c-5 0-8-3-8-8z"
        fill={p.soft}
        stroke={p.ink}
        strokeWidth="4"
      />
      <path d="M148 144c10-8 24-10 40-12" {...stroke(p, 3)} opacity="0.35" />
      <path d="M196 138c14 0 22 8 24 20" {...stroke(p, 3)} opacity="0.35" />
      {/* handle */}
      <path d="M142 144c0-22 16-30 34-30s30 8 30 26" fill="none" {...stroke(p, 5)} />
      {/* cord */}
      <path d="M96 132c-16-8-24-4-28 6" {...stroke(p, 3)} opacity="0.5" />
    </g>
  )
}

function Vacuum({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="90" ry="8" fill={p.ink} opacity="0.1" />
      {/* stick */}
      <path d="M200 100v112" {...stroke(p, 7)} />
      <path d="M200 104h-6" {...stroke(p, 5)} />
      {/* handle */}
      <path d="M186 96h34v-10c0-6-6-10-14-10h-6c-8 0-14 4-14 10z" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
      {/* canister */}
      <rect x="182" y="146" width="38" height="52" rx="10" fill={p.accent} fillOpacity="0.5" stroke={p.ink} strokeWidth="3.5" />
      <path d="M190 160h22M190 172h16" {...stroke(p, 2.5)} opacity="0.35" />
      {/* floor head */}
      <path d="M158 220h84l10 16h-104z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
      <path d="M170 228h60" {...stroke(p, 2.5)} opacity="0.3" />
      {/* dust */}
      <circle cx="268" cy="150" r="4" fill={p.ink} opacity="0.15" />
      <circle cx="282" cy="168" r="3" fill={p.ink} opacity="0.12" />
    </g>
  )
}


function Shelf({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="118" ry="8" fill={p.ink} opacity="0.1" />
      <path d="M84 232V88h232v144" fill="none" {...stroke(p, 5)} />
      <path d="M84 126h232M84 164h232M84 200h232" {...stroke(p, 4)} />
      <rect x="102" y="96" width="48" height="30" rx="4" fill={p.accent} fillOpacity="0.45" stroke={p.ink} strokeWidth="3" />
      <rect x="160" y="106" width="34" height="20" rx="4" fill={p.soft} stroke={p.ink} strokeWidth="3" />
      <rect x="204" y="92" width="42" height="34" rx="4" fill={p.accent} fillOpacity="0.28" stroke={p.ink} strokeWidth="3" />
      <path d="M260 126v-18" {...stroke(p, 3)} opacity="0.5" />
      <rect x="98" y="136" width="62" height="28" rx="5" fill={p.soft} stroke={p.ink} strokeWidth="3" />
      <rect x="172" y="140" width="72" height="24" rx="5" fill={p.accent} fillOpacity="0.34" stroke={p.ink} strokeWidth="3" />
      <rect x="108" y="172" width="46" height="28" rx="4" fill={p.accent} fillOpacity="0.24" stroke={p.ink} strokeWidth="3" />
      <rect x="166" y="176" width="54" height="24" rx="4" fill={p.soft} stroke={p.ink} strokeWidth="3" />
      <rect x="232" y="168" width="34" height="32" rx="4" fill={p.accent} fillOpacity="0.4" stroke={p.ink} strokeWidth="3" />
      <path d="M100 210h96" {...stroke(p, 3)} opacity="0.25" />
    </g>
  )
}


function Pot({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="110" ry="8" fill={p.ink} opacity="0.1" />
      {/* body */}
      <path d="M126 232c-6-14-8-28-8-42 0-18 10-30 26-33l56-6 56 6c16 3 26 15 26 33 0 14-2 28-8 42z"
        fill={p.accent} fillOpacity="0.32" stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
      {/* lid */}
      <path d="M118 154c0-14 12-24 30-26l52-5 52 5c18 2 30 12 30 26z" fill={p.soft} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M176 128h48" {...stroke(p, 4)} opacity="0.5" />
      <rect x="186" y="112" width="28" height="12" rx="5" fill={p.accent} fillOpacity="0.75" stroke={p.ink} strokeWidth="3" />
      {/* handles */}
      <path d="M118 186c-14 0-22 6-22 16s8 14 22 14" fill="none" {...stroke(p, 4)} />
      <path d="M282 186c14 0 22 6 22 16s-8 14-22 14" fill="none" {...stroke(p, 4)} />
      {/* control panel */}
      <rect x="158" y="186" width="84" height="32" rx="6" fill={p.bg1} stroke={p.ink} strokeWidth="3" />
      <path d="M170 196h30M170 208h44" {...stroke(p, 2.5)} opacity="0.35" />
      <circle cx="226" cy="198" r="5" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="2.5" />
    </g>
  )
}

function Appliance({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="118" ry="8" fill={p.ink} opacity="0.1" />
      <path d="M104 232h200" {...stroke(p, 4)} opacity="0.35" />
      {/* body */}
      <rect x="106" y="126" width="188" height="106" rx="10" fill={p.accent} fillOpacity="0.28" stroke={p.ink} strokeWidth="4" />
      {/* door */}
      <rect x="120" y="140" width="112" height="78" rx="6" fill={p.ink} opacity="0.78" />
      <path d="M132 152c18 10 40 12 62 10" {...stroke(p, 2.5)} opacity="0.18" />
      <path d="M120 140h112" {...stroke(p, 3)} opacity="0.5" />
      {/* handle */}
      <path d="M238 150v56" {...stroke(p, 6)} opacity="0.6" />
      {/* panel */}
      <circle cx="268" cy="158" r="7" fill={p.bg1} stroke={p.ink} strokeWidth="3" />
      <path d="M258 182h20M258 196h20" {...stroke(p, 3)} opacity="0.4" />
      <rect x="256" y="206" width="24" height="8" rx="4" fill={p.bg1} stroke={p.ink} strokeWidth="2.5" />
      {/* feet */}
      <path d="M124 232v8M276 232v8" {...stroke(p, 4)} opacity="0.5" />
    </g>
  )
}

function Coffee({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="96" ry="8" fill={p.ink} opacity="0.1" />
      {/* machine body */}
      <path d="M136 232V132c0-10 6-16 16-16h96c10 0 16 6 16 16v100z" fill={p.accent} fillOpacity="0.3" stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
      {/* top water tank */}
      <path d="M148 132V88h104v44" fill={p.bg1} fillOpacity="0.7" stroke={p.ink} strokeWidth="3.5" />
      <path d="M158 96h84" {...stroke(p, 2.5)} opacity="0.3" />
      {/* spout */}
      <path d="M186 132v18h28v-18" fill={p.ink} opacity="0.55" />
      {/* carafe */}
      <path d="M168 232v-52h64v52z" fill="#fffdf8" fillOpacity="0.65" stroke={p.ink} strokeWidth="3.5" />
      <path d="M168 196h64" {...stroke(p, 3)} opacity="0.5" />
      <path d="M180 202h40v22h-40z" fill={p.accent} fillOpacity="0.35" />
      {/* handle + base */}
      <path d="M232 194c14 0 18 8 18 16s-4 16-18 16" fill="none" {...stroke(p, 3.5)} />
      <path d="M156 232h88" {...stroke(p, 4)} />
      <circle cx="216" cy="86" r="5" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="2.5" />
    </g>
  )
}

function Vase({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="120" ry="8" fill={p.ink} opacity="0.1" />
      <path d="M60 232h280" {...stroke(p, 4)} opacity="0.3" />
      {/* tall vase */}
      <path d="M150 232c-8-16-10-34-4-50 4-12 10-18 18-20v-10h16v10c8 2 14 8 18 20 6 16 4 34-4 50z"
        fill={p.accent} fillOpacity="0.35" stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
      <path d="M164 152c-2-26 4-42 12-52M164 160c-10-16-20-22-30-24M168 158c8-14 18-18 26-18" {...stroke(p, 3)} opacity="0.6" />
      <circle cx="176" cy="98" r="7" fill={p.accent} fillOpacity="0.7" stroke={p.ink} strokeWidth="2.5" />
      <circle cx="134" cy="132" r="5" fill={p.soft} stroke={p.ink} strokeWidth="2.5" />
      <circle cx="196" cy="136" r="5" fill={p.soft} stroke={p.ink} strokeWidth="2.5" />
      {/* small vase */}
      <path d="M236 232c-6-10-8-20-4-28 3-6 8-8 14-8s11 2 14 8c4 8 2 18-4 28z"
        fill={p.soft} stroke={p.ink} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M246 196c0-12 4-18 8-22" {...stroke(p, 2.5)} opacity="0.5" />
      <circle cx="254" cy="172" r="5" fill={p.accent} fillOpacity="0.6" stroke={p.ink} strokeWidth="2.5" />
    </g>
  )
}


function Ball({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 4} rx="92" ry="9" fill={p.ink} opacity="0.12" />
      <circle cx="200" cy="172" r="66" fill={p.accent} fillOpacity="0.42" stroke={p.ink} strokeWidth="5" />
      <path d="M140 150c34 16 62 40 74 74" {...stroke(p, 3)} opacity="0.35" />
      <path d="M262 150c-34 16-62 40-74 74" {...stroke(p, 3)} opacity="0.35" />
      <path d="M136 196c30-10 62-10 96 2" {...stroke(p, 3)} opacity="0.25" />
      <path d="M200 106v132" {...stroke(p, 2.5)} opacity="0.15" />
    </g>
  )
}

function Hanger({ p }) {
  return (
    <g>
      <ellipse cx="200" cy={GROUND + 3} rx="110" ry="8" fill={p.ink} opacity="0.1" />
      {/* rail */}
      <path d="M72 74h256" {...stroke(p, 5)} />
      <path d="M72 74v-14M328 74v-14" {...stroke(p, 3)} opacity="0.35" />
      {/* hanger + shirt */}
      <path d="M150 74v16" {...stroke(p, 3)} />
      <path d="M120 128l30-38 30 38" fill="none" {...stroke(p, 4)} />
      <path
        d="M150 122l-44 22v58h88v-58z"
        fill={p.accent}
        fillOpacity="0.32"
        stroke={p.ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M132 128l18 12 18-12" {...stroke(p, 3)} opacity="0.35" />
      {/* empty hangers */}
      <path d="M236 90v14" {...stroke(p, 3)} />
      <path d="M214 138l22-34 22 34" fill="none" {...stroke(p, 3.5)} opacity="0.75" />
      <path d="M266 90v14" {...stroke(p, 3)} />
      <path d="M250 132l16-28 16 28" fill="none" {...stroke(p, 3.5)} opacity="0.55" />
    </g>
  )
}

const SCENES = { car: Car, dining: Dining, bed: Bed, desk: Desk, kitchen: Kitchen, kids: Kids, tv: Tv, rug: Rug, box: Box, lamp: Lamp, piano: Piano, bike: Bike, books: Books,
  golf: Golf, printer: Printer, iron: Iron, vacuum: Vacuum, shelf: Shelf,
  pot: Pot, appliance: Appliance, coffee: Coffee, vase: Vase,
  ball: Ball, hanger: Hanger }
