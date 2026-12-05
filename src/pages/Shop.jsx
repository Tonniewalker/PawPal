import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { Coin } from '../components/TopBar'
import { FOOD_GROUPS, FOODS } from '../config'
import { foodCount } from '../petLogic'

// ===== ร้านค้า =====
export default function Shop({ pet, care }) {
  const navigate = useNavigate()

  const coins = (
    <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_3px_0_rgba(46,58,89,0.12)]" aria-label={`มีเหรียญ ${pet.coins}`}>
      <Coin />
      <span className="text-base font-bold tabular-nums">{pet.coins}</span>
    </span>
  )

  return (
    <div className="mx-auto min-h-screen max-w-[440px] bg-paper pb-8">
      <PageHeader title="ร้านค้า" right={coins} />

      <div role="tablist" aria-label="หมวดสินค้า" className="mx-5 mt-1 grid grid-cols-2 gap-1 rounded-2xl bg-line p-1">
        <button
          type="button"
          role="tab"
          aria-selected="true"
          className="rounded-xl bg-white py-2 font-semibold shadow-sm"
        >
          🍖 อาหาร
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          onClick={() => navigate('/wardrobe')}
          className="rounded-xl py-2 font-semibold text-ink/60"
        >
          👕 ชุดแต่งตัว
        </button>
      </div>

      {/* ชั้นวางอาหาร */}
      <div className="mx-3 mt-3 overflow-hidden rounded-3xl bg-[#F3A93B] pb-2 shadow-[inset_0_0_0_4px_rgba(150,80,20,0.25)]">
        {FOOD_GROUPS.map((g) => (
          <Shelf key={g.key} group={g} pet={pet} care={care} />
        ))}
      </div>
      <p className="mx-5 mt-4 text-center text-sm text-ink/60">แตะอาหารเพื่อซื้อ · ได้เหรียญจากการดูแลน้อง เลเวลอัป และโบนัสรายวัน</p>
    </div>
  )
}

const VISIBLE = 3 // จำนวนที่เห็นต่อชั้น

// ชั้นวาง 1 ชั้น เลื่อนซ้าย/ขวาทีละหน้า
function Shelf({ group, pet, care }) {
  const keys = Object.keys(FOODS).filter((k) => FOODS[k].group === group.key)
  const last = keys.length - VISIBLE
  const [start, setStart] = useState(0)
  const [flash, setFlash] = useState(null) // ชิ้นที่เพิ่งซื้อ (โชว์ +1)

  function buy(key) {
    if (!care.buy(key).ok) return
    setFlash({ key, id: Date.now() })
    setTimeout(() => setFlash(null), 700)
  }

  return (
    <section className="relative pt-4" aria-label={group.label}>
      <h2 className="ml-4 inline-block rounded-full bg-[#9A5A22] px-3 py-0.5 text-sm font-bold text-white">{group.label}</h2>
      <div className="relative mx-8 overflow-hidden">
        <ul className="flex transition-transform duration-300" style={{ transform: `translateX(-${(start * 100) / VISIBLE}%)` }}>
          {keys.map((key, i) => {
            const f = FOODS[key]
            const free = f.price === 0
            const count = foodCount(pet, key)
            const visible = i >= start && i < start + VISIBLE
            return (
              <li key={key} className="relative flex shrink-0 basis-1/3 flex-col items-center pt-2">
                <button
                  type="button"
                  onClick={() => !free && buy(key)}
                  disabled={!free && pet.coins < f.price}
                  tabIndex={visible ? 0 : -1}
                  aria-label={free ? `${f.label} ฟรี` : `ซื้อ${f.label} ราคา ${f.price} เหรียญ (มี ${count})`}
                  className="group flex w-full flex-col items-center"
                >
                  {/* อาหาร + จาน */}
                  <span className="relative z-10 text-[56px] leading-none transition-transform group-active:scale-90 group-disabled:opacity-50" aria-hidden="true">
                    {f.icon}
                  </span>
                  <span className="-mt-2.5 h-5 w-24 rounded-[50%] bg-white shadow-[0_2px_0_rgba(0,0,0,0.12)]" aria-hidden="true" />
                  {/* ชั้นไม้ */}
                  <span className="mt-0.5 h-3 w-[calc(100%+1px)] self-stretch bg-[#C9844A] shadow-[0_5px_0_#9A5A22]" aria-hidden="true" />
                  <span className="mt-2.5 max-w-full truncate px-1 text-xs font-semibold text-[#5A2E0C]">{f.label}</span>
                  {/* ป้ายราคา */}
                  <span className="mt-0.5 flex items-center gap-1 rounded-lg border-2 border-[#C9B79A] bg-[#FFF8EC] px-2 py-0.5 text-sm font-bold group-disabled:opacity-60">
                    {free ? 'ฟรี' : (
                      <>
                        {f.price} <Coin size={16} />
                      </>
                    )}
                  </span>
                </button>
                {!free && count > 0 && (
                  <span className="absolute right-3 top-0 z-10 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-ink px-1 text-xs font-bold text-white tabular-nums">
                    {count}
                  </span>
                )}
                {flash?.key === key && (
                  <span key={flash.id} className="pop-up pointer-events-none absolute left-1/2 top-0 z-20 font-bold text-white">
                    +1
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      <ShelfArrow dir={-1} disabled={start === 0} onClick={() => setStart((n) => Math.max(0, n - VISIBLE))} />
      <ShelfArrow dir={1} disabled={start >= last} onClick={() => setStart((n) => Math.min(last, n + VISIBLE))} />
    </section>
  )
}

function ShelfArrow({ dir, disabled, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir < 0 ? 'ก่อนหน้า' : 'ถัดไป'}
      className={`absolute top-[45%] flex h-12 w-8 -translate-y-1/2 items-center justify-center disabled:opacity-25 ${dir < 0 ? 'left-0' : 'right-0'}`}
    >
      <svg viewBox="0 0 20 32" className="h-8 w-5" aria-hidden="true">
        <path d={dir < 0 ? 'M15 4 L5 16 L15 28' : 'M5 4 L15 16 L5 28'} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
