import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Coin } from '../components/TopBar'
import PetAvatar from '../components/pets/PetAvatar'
import { OUTFIT_SLOTS, OUTFITS } from '../config'
import { getLevel } from '../petLogic'
import { getSpecies } from '../species'

// ปุ่มกลมของแต่ละช่อง
const SLOT_BUTTONS = {
  head: { side: 'right', top: '17%', icon: <CapIcon /> },
  face: { side: 'left', top: '30%', icon: <GlassesIcon /> },
  body: { side: 'right', top: '60%', icon: <ShirtIcon /> },
}

// รายการในช่อง: ไม่ใส่ + ของเรียงตามเลเวลและราคา
function slotItems(slot) {
  const items = Object.entries(OUTFITS)
    .filter(([, o]) => o.slot === slot)
    .sort(([, a], [, b]) => a.level - b.level || a.price - b.price)
    .map(([id]) => id)
  return [null, ...items]
}

// ===== ห้องแต่งตัว =====
export default function Wardrobe({ pet, care }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { level } = getLevel(pet.exp)
  const [open, setOpen] = useState(null) // { slot, index }
  const [bought, setBought] = useState(null)

  const items = open ? slotItems(open.slot) : []
  const id = open ? items[open.index] : null
  // ลองใส่ชิ้นที่กำลังดู
  const shown = open ? { ...pet.worn, [open.slot]: id } : pet.worn

  function goBack() {
    if (location.key === 'default') navigate('/')
    else navigate(-1)
  }

  function toggleSlot(slot) {
    if (open?.slot === slot) return setOpen(null)
    setOpen({ slot, index: Math.max(0, slotItems(slot).indexOf(pet.worn[slot])) })
  }

  function step(dir) {
    setOpen((o) => ({ ...o, index: (o.index + dir + items.length) % items.length }))
  }

  function buy() {
    if (!care.buyOutfit(id).ok) return
    setBought(Date.now())
    setTimeout(() => setBought(null), 900)
  }

  return (
    <div className="relative mx-auto h-[100dvh] max-w-[440px] overflow-hidden">
      <RoomBackground />

      {/* แถบบน */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3 pt-3">
        <button
          type="button"
          onClick={goBack}
          aria-label="กลับ"
          className="care-btn flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl"
        >
          ←
        </button>
        <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_3px_0_rgba(46,58,89,0.12)]" aria-label={`มีเหรียญ ${pet.coins}`}>
          <Coin />
          <span className="text-base font-bold tabular-nums">{pet.coins}</span>
        </span>
      </header>

      {/* สัตว์เลี้ยง */}
      <div className="absolute inset-x-0 bottom-[24%] flex justify-center" onClick={() => setOpen(null)}>
        <div className="w-[72%]">
          <PetAvatar species={pet.species} face="happy" level={level} outfit={shown} label={`${getSpecies(pet.species).label} ${pet.name}`} />
        </div>
      </div>

      {/* ปุ่มเลือกช่อง */}
      {OUTFIT_SLOTS.map((slot) => {
        const b = SLOT_BUTTONS[slot.key]
        const active = open?.slot === slot.key
        const newCount = slotItems(slot.key).filter((i) => i && !pet.wardrobe.includes(i) && OUTFITS[i].level <= level).length
        return (
          <button
            key={slot.key}
            type="button"
            onClick={() => toggleSlot(slot.key)}
            aria-label={slot.label}
            aria-pressed={active}
            className={`absolute z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 shadow-[0_4px_0_rgba(46,58,89,0.18)] transition-transform ${
              active ? 'scale-110 border-white bg-leaf text-white' : 'border-white bg-white text-ink'
            }`}
            style={{ top: b.top, [b.side]: '6%' }}
          >
            <span className="block h-9 w-9">{b.icon}</span>
            {newCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-berry px-1 text-sm font-bold text-white">
                {newCount}
              </span>
            )}
          </button>
        )
      })}

      {/* popup เลือกชุด */}
      {open && (
        <div className="toast-in absolute inset-x-3 bottom-3 z-20 rounded-3xl bg-white px-2 pb-4 pt-3 shadow-[0_6px_0_rgba(46,58,89,0.15)]">
          <div className="flex items-center">
            <ArrowButton dir={-1} onClick={() => step(-1)} />
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate text-[22px] font-bold leading-tight">{id ? OUTFITS[id].label : 'ไม่ใส่'}</p>
              <p className="text-sm text-ink/50">
                {open.index + 1} / {items.length}
              </p>
            </div>
            <ArrowButton dir={1} onClick={() => step(1)} />
          </div>
          <div className="relative mt-2 flex justify-center">
            <ItemAction pet={pet} level={level} id={id} slot={open.slot} care={care} onBuy={buy} />
            {bought && (
              <span key={bought} className="pop-up pointer-events-none absolute left-1/2 top-0 text-2xl">
                ✨
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ปุ่มของชิ้นที่กำลังดู: ซื้อ / ใส่ / ถอด / ล็อก
function ItemAction({ pet, level, id, slot, care, onBuy }) {
  const pill = 'min-w-[9rem] rounded-full px-5 py-2 text-lg font-bold'
  const worn = pet.worn[slot]

  if (!id) {
    if (!worn) return <span className={`${pill} bg-line text-ink/50`}>ไม่ได้ใส่อยู่</span>
    return (
      <button type="button" onClick={() => care.takeOff(slot)} className={`care-btn ${pill} bg-white`}>
        ถอดออก
      </button>
    )
  }
  const o = OUTFITS[id]
  if (worn === id) {
    return (
      <button type="button" onClick={() => care.takeOff(slot)} aria-label={`ถอด${o.label}`} className={`${pill} bg-leaf/15 text-[#3E7A2A]`}>
        ✓ ใส่อยู่
      </button>
    )
  }
  if (pet.wardrobe.includes(id)) {
    return (
      <button type="button" onClick={() => care.wear(id)} className={`care-btn ${pill} border-[#3E7A2A] bg-leaf text-white`}>
        ใส่
      </button>
    )
  }
  if (level < o.level) return <span className={`${pill} bg-line text-ink/60`}>🔒 ปลดล็อก Lv.{o.level}</span>
  return (
    <button
      type="button"
      onClick={onBuy}
      disabled={pet.coins < o.price}
      aria-label={`ซื้อ${o.label} ราคา ${o.price} เหรียญ`}
      className={`care-btn ${pill} flex items-center justify-center gap-1.5 border-[#3E7A2A] bg-leaf text-white disabled:border-line disabled:bg-line disabled:text-ink/50`}
    >
      {o.price} <Coin size={20} />
    </button>
  )
}

function ArrowButton({ dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? 'ชิ้นก่อนหน้า' : 'ชิ้นถัดไป'}
      className="flex h-14 w-12 shrink-0 items-center justify-center"
    >
      <svg viewBox="0 0 24 32" className="h-10 w-8" aria-hidden="true">
        <path d={dir < 0 ? 'M18 4 L6 16 L18 28' : 'M6 4 L18 16 L6 28'} fill="none" stroke="#5FA449" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

function CapIcon() {
  return (
    <svg viewBox="0 0 36 36" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 23 A12 12 0 0 1 29 23 Z" />
      <path d="M22 22 Q32 21 34 25 Q28 27 22 25" />
      <circle cx="17" cy="10.5" r="1.6" fill="currentColor" />
    </svg>
  )
}

function ShirtIcon() {
  return (
    <svg viewBox="0 0 36 36" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 5 Q18 9 23 5 L32 10 L29 17 L26 15 V31 H10 V15 L7 17 L4 10 Z" />
    </svg>
  )
}

function GlassesIcon() {
  return (
    <svg viewBox="0 0 36 36" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="10" cy="20" r="6" />
      <circle cx="26" cy="20" r="6" />
      <path d="M16 19 Q18 17 20 19 M4 18 L2 12 M32 18 L34 12" />
    </svg>
  )
}

// ฉากห้องแต่งตัว
function RoomBackground() {
  const shirts = ['#F2A65A', '#7CC6B8', '#E5484D', '#8E7CF0', '#FFC93C']
  const folded = [['#7CC6B8', '#F2A65A'], ['#FF7AA8', '#5B9BE6', '#FFF3C4'], ['#8E7CF0', '#E3A867']]
  return (
    <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* ผนัง + พื้น */}
      <rect width="400" height="800" fill="#FBE9D0" />
      <rect x="110" y="0" width="180" height="560" fill="#FFF3E2" />
      <path d="M0 560 H400 V800 H0 Z" fill="#E8B98C" />
      <ellipse cx="200" cy="600" rx="150" ry="34" fill="#F3CFA6" />

      {/* ราวแขวนเสื้อ */}
      <rect x="0" y="90" width="110" height="470" fill="#E9C9A0" />
      <rect x="0" y="130" width="104" height="6" rx="3" fill="#B98A5C" />
      {shirts.map((c, i) => (
        <g key={c} transform={`translate(${8 + i * 19} 136)`}>
          <path d="M9 0 v6" stroke="#9AA6B8" strokeWidth="2" />
          <path d="M0 10 L9 6 L18 10 L18 70 Q9 74 0 70 Z" fill={c} />
        </g>
      ))}
      <rect x="0" y="330" width="110" height="10" fill="#D9B184" />
      <rect x="10" y="360" width="88" height="80" rx="8" fill="#F2DDBF" />
      <rect x="10" y="456" width="88" height="80" rx="8" fill="#F2DDBF" />

      {/* ชั้นวางของ */}
      <rect x="290" y="90" width="110" height="470" fill="#E9C9A0" />
      {folded.map((stack, row) => (
        <g key={row} transform={`translate(300 ${150 + row * 130})`}>
          <rect x="-6" y="40" width="102" height="8" fill="#D9B184" />
          {stack.map((c, i) => (
            <rect key={c} x={6 + (i % 2) * 6} y={28 - i * 13} width="70" height="12" rx="4" fill={c} />
          ))}
        </g>
      ))}
    </svg>
  )
}
