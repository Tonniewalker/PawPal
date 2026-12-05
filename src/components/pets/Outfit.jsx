// ===== ชุดแต่งตัว =====
import { useId } from 'react'
import { INK, LevelTag } from './parts'

// ตำแหน่งหัว/ตาของแต่ละชนิด
const ANCHORS = {
  dog: { head: { y: 52, scale: 1 }, eyes: { y: 80, gap: 40 } },
  cat: { head: { y: 55, scale: 0.92 }, eyes: { y: 82, gap: 40 } },
  rabbit: { head: { y: 57, scale: 0.88 }, eyes: { y: 83, gap: 38 } },
  fox: { head: { y: 55, scale: 0.92 }, eyes: { y: 82, gap: 40 } },
  bird: { head: { y: 62, scale: 1 }, eyes: { y: 86, gap: 44 } },
}

// ตัว (วงรี) + ช่วงที่ใส่เสื้อ + ตำแหน่งป้ายเลเวล
const BODIES = {
  dog: { cy: 153, rx: 46, ry: 38, top: 127, bottom: 172, tag: 134 },
  cat: { cy: 155, rx: 42, ry: 36, top: 127, bottom: 172, tag: 134 },
  rabbit: { cy: 156, rx: 44, ry: 36, top: 126, bottom: 170, tag: 134 },
  fox: { cy: 155, rx: 42, ry: 36, top: 127, bottom: 172, tag: 134 },
  bird: { cy: 120, rx: 56, ry: 68, top: 112, bottom: 170, tag: 141 },
}

const GOLD = '#FFC93C'
const GOLD_DARK = '#E0A800'
const RED = '#E5484D'
const WHITE = '#FFFDF8'

function Cap() {
  return (
    <g>
      <path d="M-30 2 A30 28 0 0 1 30 2 Z" fill={RED} />
      <path d="M12 -2 Q40 -4 48 4 Q30 10 12 4 Z" fill="#B8343A" />
      <path d="M0 -26 V2" stroke="#B8343A" strokeWidth="2" />
      <circle cx="0" cy="-26" r="3.5" fill="#B8343A" />
    </g>
  )
}

function Party() {
  return (
    <g>
      <path d="M-24 2 L0 -52 L24 2 Z" fill="#8E7CF0" />
      <path d="M-15 -18 L13 -28 M-20 -6 L19 -16 M-9 -32 L7 -39" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
      <path d="M-24 2 Q0 8 24 2" fill="none" stroke="#6E5BD6" strokeWidth="3" />
      <circle cx="0" cy="-54" r="6.5" fill="#FF7AA8" />
    </g>
  )
}

function Bow() {
  return (
    <g transform="translate(14 -6) rotate(12)">
      <path d="M0 0 L-28 -16 Q-36 0 -28 14 Z" fill="#FF7AA8" stroke="#E35A8C" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 0 L28 -16 Q36 0 28 14 Z" fill="#FF7AA8" stroke="#E35A8C" strokeWidth="2.5" strokeLinejoin="round" />
      <circle r="7" fill="#E35A8C" />
    </g>
  )
}

function Beanie() {
  return (
    <g>
      <path d="M-30 -2 A30 30 0 0 1 30 -2 Z" fill="#4FB6A8" />
      <path d="M-10 -28 V-4 M0 -30 V-4 M10 -28 V-4" stroke="#3E9A8D" strokeWidth="2" />
      <rect x="-34" y="-8" width="68" height="13" rx="6.5" fill="#3E9A8D" />
      <circle cx="0" cy="-33" r="8" fill={WHITE} />
    </g>
  )
}

const FLOWERS = [[-28, -1, '#FF7AA8'], [-14, -7, GOLD], [0, -9, '#9FD3EA'], [14, -7, '#FF7AA8'], [28, -1, GOLD]]

function Flowers() {
  return (
    <g>
      <path d="M-34 2 Q0 -16 34 2" fill="none" stroke="#6BBF59" strokeWidth="4" strokeLinecap="round" />
      {FLOWERS.map(([x, y, c]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx="0" cy="-5" r="4.5" fill={c} transform={`rotate(${a})`} />
          ))}
          <circle r="3" fill="#FFF3C4" />
        </g>
      ))}
    </g>
  )
}

function Chef() {
  return (
    <g fill={WHITE} stroke="#D9D4CA" strokeWidth="2">
      <circle cx="-15" cy="-24" r="14" />
      <circle cx="15" cy="-24" r="14" />
      <circle cx="0" cy="-33" r="17" />
      <rect x="-22" y="-14" width="44" height="16" rx="3" />
    </g>
  )
}

function Cowboy() {
  return (
    <g>
      <ellipse cx="0" cy="-1" rx="46" ry="8" fill="#A0673A" />
      <path d="M-22 -2 Q-25 -34 -10 -34 Q0 -27 10 -34 Q25 -34 22 -2 Z" fill="#B97A45" />
      <rect x="-23" y="-12" width="46" height="7" fill="#6E4325" />
    </g>
  )
}

function Santa() {
  return (
    <g>
      <path d="M-28 -2 C-24 -40 12 -58 36 -30 L26 -2 Z" fill={RED} />
      <circle cx="37" cy="-28" r="7.5" fill={WHITE} />
      <rect x="-33" y="-10" width="66" height="13" rx="6.5" fill={WHITE} />
    </g>
  )
}

function Wizard() {
  return (
    <g>
      <path d="M-24 -2 L2 -68 Q10 -60 18 -62 Q12 -56 10 -48 L24 -2 Z" fill="#3D4C9E" />
      <ellipse cx="0" cy="-1" rx="42" ry="7.5" fill="#2E3A7A" />
      <path d="M-4 -30 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1 z" fill={GOLD} />
      <circle cx="8" cy="-16" r="2.5" fill={GOLD} />
      <circle cx="-10" cy="-12" r="2" fill={GOLD} />
    </g>
  )
}

function Crown() {
  return (
    <g>
      <path d="M-26 2 L-28 -26 L-13 -12 L0 -32 L13 -12 L28 -26 L26 2 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="0" cy="-6" r="4.5" fill={RED} />
      <circle cx="-15" cy="-4" r="3" fill="#5B9BE6" />
      <circle cx="15" cy="-4" r="3" fill="#5B9BE6" />
      <circle cx="0" cy="-34" r="3" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.5" />
    </g>
  )
}

// แขนแว่น + สะพานจมูก
function Frame({ color = INK, r = 11 }) {
  return (
    <g fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
      <path d={`M${-20 + r - 2} -1 Q0 -6 ${20 - r + 2} -1`} />
      <path d={`M${-20 - r} -2 L-36 -5 M${20 + r} -2 L36 -5`} />
    </g>
  )
}

function Round() {
  return (
    <g>
      <Frame />
      <circle cx="-20" cy="0" r="11" fill="rgba(255,255,255,0.3)" stroke={INK} strokeWidth="3" />
      <circle cx="20" cy="0" r="11" fill="rgba(255,255,255,0.3)" stroke={INK} strokeWidth="3" />
    </g>
  )
}

function Sunglasses() {
  return (
    <g>
      <Frame r={13} />
      <rect x="-33" y="-9" width="26" height="18" rx="7" fill="#2E3A59" />
      <rect x="7" y="-9" width="26" height="18" rx="7" fill="#2E3A59" />
      <path d="M-28 -4 l6 0 M12 -4 l6 0" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </g>
  )
}

const HEART = 'M0 -4 C0 -12 -14 -12 -14 -2 C-14 6 -4 10 0 14 C4 10 14 6 14 -2 C14 -12 0 -12 0 -4 Z'

function HeartGlasses() {
  return (
    <g>
      <Frame color="#E35A8C" r={13} />
      {[-20, 20].map((x) => (
        <path key={x} d={HEART} transform={`translate(${x} -1)`} fill="#FF5C8A" fillOpacity="0.85" stroke="#E35A8C" strokeWidth="2.5" strokeLinejoin="round" />
      ))}
    </g>
  )
}

const STAR = 'M0 -14 L4 -5 L14 -4 L6.5 3 L9 13 L0 8 L-9 13 L-6.5 3 L-14 -4 L-4 -5 Z'

function StarGlasses() {
  return (
    <g>
      <Frame color={GOLD_DARK} r={13} />
      {[-20, 20].map((x) => (
        <path key={x} d={STAR} transform={`translate(${x} 0)`} fill={GOLD} fillOpacity="0.9" stroke={GOLD_DARK} strokeWidth="2.5" strokeLinejoin="round" />
      ))}
    </g>
  )
}

function Hero() {
  const hole = (x) => `M${x - 9} 0 a9 7 0 1 0 18 0 a9 7 0 1 0 -18 0`
  return (
    <g>
      <path d="M-34 -4 L-46 -10 M-34 2 L-45 8" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      <path
        d={`M-36 -6 Q-20 -18 0 -9 Q20 -18 36 -6 Q36 12 18 12 Q6 12 0 5 Q-6 12 -18 12 Q-36 12 -36 -6 Z ${hole(-20)} ${hole(20)}`}
        fill={RED}
        fillRule="evenodd"
      />
    </g>
  )
}

// ===== เสื้อ =====
const BASE = 'M-50 0 H50 V45 H-50 Z'

function Shirt({ color, hem, children }) {
  return (
    <g>
      <path d={BASE} fill={color} />
      {children}
      <rect x="-50" y="41" width="100" height="4" fill={hem} />
    </g>
  )
}

const neck = (c) => <path d="M-14 0 Q0 9 14 0" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />

function Tee() {
  return <Shirt color={RED} hem="#B8343A">{neck('#B8343A')}</Shirt>
}

function Stripes() {
  return (
    <Shirt color={WHITE} hem="#2E3A7A">
      {[6, 16, 26, 36].map((y) => (
        <rect key={y} x="-50" y={y} width="100" height="5" fill="#3D4C9E" />
      ))}
      {neck('#2E3A7A')}
    </Shirt>
  )
}

function Hoodie() {
  return (
    <Shirt color="#6BBF59" hem="#4E9A40">
      <path d="M-24 0 Q0 16 24 0 Z" fill="#4E9A40" />
      <rect x="-18" y="24" width="36" height="14" rx="5" fill="#4E9A40" />
      <path d="M-6 6 V16 M6 6 V16" stroke={WHITE} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="-6" cy="17" r="2" fill={WHITE} />
      <circle cx="6" cy="17" r="2" fill={WHITE} />
    </Shirt>
  )
}

function Overalls() {
  return (
    <Shirt color="#FFF3C4" hem="#3F78BF">
      <rect x="-18" y="8" width="36" height="37" rx="4" fill="#5B9BE6" />
      <rect x="-50" y="28" width="100" height="17" fill="#5B9BE6" />
      <path d="M-16 10 L-26 0 M16 10 L26 0" stroke="#5B9BE6" strokeWidth="5" strokeLinecap="round" />
      <rect x="-9" y="15" width="18" height="10" rx="2" fill="none" stroke="#3F78BF" strokeWidth="2" />
      <circle cx="-14" cy="11" r="2.5" fill={GOLD} />
      <circle cx="14" cy="11" r="2.5" fill={GOLD} />
    </Shirt>
  )
}

function Sweater() {
  return (
    <Shirt color="#F2A65A" hem="#D9843A">
      <path d="M-50 22 L-40 15 L-30 22 L-20 15 L-10 22 L0 15 L10 22 L20 15 L30 22 L40 15 L50 22" fill="none" stroke={WHITE} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M-50 32 L-40 25 L-30 32 L-20 25 L-10 32 L0 25 L10 32 L20 25 L30 32 L40 25 L50 32" fill="none" stroke="#E5484D" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-16 0 Q0 10 16 0" fill="none" stroke="#D9843A" strokeWidth="5" />
    </Shirt>
  )
}

const HAWAII_FLOWERS = [[-30, 10, '#FF7AA8'], [20, 8, GOLD], [-8, 26, GOLD], [32, 30, '#FF7AA8'], [-36, 34, GOLD], [8, 40, '#FF7AA8']]

function Hawaii() {
  return (
    <Shirt color="#3FB8C9" hem="#2E95A5">
      {HAWAII_FLOWERS.map(([x, y, c]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4" rx="2.6" ry="4" fill={c} transform={`rotate(${a})`} />
          ))}
          <circle r="2" fill={WHITE} />
        </g>
      ))}
      <path d="M-16 0 L-4 12 L0 4 Z M16 0 L4 12 L0 4 Z" fill="#E9F7F9" />
      <path d="M0 6 V45" stroke="#2E95A5" strokeWidth="1.5" />
    </Shirt>
  )
}

function Sailor() {
  return (
    <Shirt color={WHITE} hem="#3D4C9E">
      <path d="M-32 0 L0 22 L32 0 Z" fill="#3D4C9E" />
      <path d="M-26 0 L0 18 L26 0" fill="none" stroke={WHITE} strokeWidth="1.8" />
      <path d="M0 20 L-6 30 L0 34 L6 30 Z" fill={RED} />
    </Shirt>
  )
}

function Tuxedo() {
  return (
    <Shirt color="#2E3A59" hem="#1F2840">
      <path d="M-14 0 L0 34 L14 0 Z" fill={WHITE} />
      <path d="M-14 0 L-4 22 M14 0 L4 22" stroke="#1F2840" strokeWidth="2" />
      <path d="M0 5 L-9 0 V10 Z M0 5 L9 0 V10 Z" fill={RED} />
      <circle cy="5" r="2.4" fill="#B8343A" />
      <circle cy="16" r="1.6" fill="#2E3A59" />
      <circle cy="24" r="1.6" fill="#2E3A59" />
    </Shirt>
  )
}

function Superhero() {
  return (
    <Shirt color="#5B9BE6" hem={RED}>
      <rect x="-50" y="33" width="100" height="8" fill={RED} />
      <rect x="-5" y="33" width="10" height="8" fill={GOLD} />
      <path d="M0 4 L12 12 L0 28 L-12 12 Z" fill={GOLD} stroke={RED} strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 10 l2 4 4 0.5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -0.5 z" fill={RED} />
    </Shirt>
  )
}

function Robe() {
  const dots = (x, ys) => ys.map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill={INK} />)
  return (
    <Shirt color="#B8343A" hem={GOLD}>
      <rect x="-7" y="0" width="14" height="45" fill={WHITE} />
      <path d="M-50 0 H50 V7 Q0 14 -50 7 Z" fill={WHITE} />
      {dots(0, [12, 22, 32])}
      {dots(-20, [4])}
      {dots(20, [4])}
      {dots(-38, [3])}
      {dots(38, [3])}
      <path d="M-50 38 H50" stroke={GOLD_DARK} strokeWidth="1.5" />
    </Shirt>
  )
}

const ART = {
  cap: Cap,
  party: Party,
  bow: Bow,
  beanie: Beanie,
  flowers: Flowers,
  chef: Chef,
  cowboy: Cowboy,
  santa: Santa,
  wizard: Wizard,
  crown: Crown,
  round: Round,
  sunglasses: Sunglasses,
  heart: HeartGlasses,
  star: StarGlasses,
  hero: Hero,
  tee: Tee,
  stripes: Stripes,
  hoodie: Hoodie,
  overalls: Overalls,
  sweater: Sweater,
  hawaii: Hawaii,
  sailor: Sailor,
  tuxedo: Tuxedo,
  superhero: Superhero,
  robe: Robe,
}

// ชุดที่ใส่อยู่บนตัวสัตว์ (ตอนหลับถอดหมวก)
export function Outfit({ species, worn, level, asleep = false }) {
  const clipId = useId()
  const a = ANCHORS[species] ?? ANCHORS.dog
  const b = BODIES[species] ?? BODIES.dog
  const Top = ART[worn?.body]
  const Hat = !asleep && ART[worn?.head]
  const Glasses = ART[worn?.face]
  return (
    <g>
      {Top && (
        <g>
          <clipPath id={clipId}>
            <ellipse cx="100" cy={b.cy} rx={b.rx} ry={b.ry} />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            <g transform={`translate(100 ${b.top}) scale(${b.rx / 50} ${(b.bottom - b.top) / 45})`}>
              <Top />
            </g>
          </g>
          {/* ป้ายเลเวลติดอกเสื้อ */}
          <LevelTag level={level} x={121} y={b.tag + 6} />
        </g>
      )}
      {Glasses && (
        <g transform={`translate(100 ${a.eyes.y}) scale(${a.eyes.gap / 40})`}>
          <Glasses />
        </g>
      )}
      {Hat && (
        <g transform={`translate(100 ${a.head.y}) scale(${a.head.scale})`}>
          <Hat />
        </g>
      )}
    </g>
  )
}
