import { useRef, useState } from 'react'
import AccountSection from '../components/AccountSection'
import PageHeader from '../components/PageHeader'
import { APP_FULL_NAME, STORAGE_KEYS } from '../config'
import { getSpecies } from '../species'

// ตัวเลือกจำลองเวลา
const SKIPS = [
  { hours: 1, label: '1 ชั่วโมง' },
  { hours: 6, label: '6 ชั่วโมง' },
  { hours: 24, label: '1 วัน' },
]

// ปุ่มจำลองเวลา: เปิดเสมอตอน npm run dev, บนเว็บจริงแตะชื่อแอปท้ายหน้า 5 ครั้ง
const DEMO_TAPS = 5

function readDemo() {
  try {
    return localStorage.getItem(STORAGE_KEYS.demo) === 'on'
  } catch {
    return false
  }
}

export default function Settings({ pet, account, onRename, onSimulateAway, onReset }) {
  const [name, setName] = useState(pet.name)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const { label } = getSpecies(pet.species)
  const [demo, setDemo] = useState(() => import.meta.env.DEV || readDemo())
  const taps = useRef({ count: 0, at: 0 })

  function tapAppName() {
    const t = Date.now()
    const n = t - taps.current.at < 1500 ? taps.current.count + 1 : 1
    taps.current = { count: n, at: t }
    if (n < DEMO_TAPS) return
    taps.current.count = 0
    const next = !demo
    try {
      localStorage.setItem(STORAGE_KEYS.demo, next ? 'on' : 'off')
    } catch {
      // ข้าม
    }
    setDemo(next)
  }

  function handleRename(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('ชื่อต้องไม่ว่าง')
      return
    }
    if (trimmed === pet.name) return
    onRename(trimmed)
    setMessage('บันทึกชื่อแล้ว')
  }

  return (
    <div className="mx-auto min-h-screen max-w-[440px] bg-paper pb-8">
      <PageHeader title="ตั้งค่า" />
      <div className="space-y-8 px-5 pt-2">

      <AccountSection account={account} />

      {/* เปลี่ยนชื่อ */}
      <section>
        <h2 className="text-lg font-bold">ชื่อ{label}</h2>
        <form onSubmit={handleRename} className="mt-2 flex gap-2" noValidate>
          <label htmlFor="rename" className="sr-only">ชื่อ{label}</label>
          <input
            id="rename"
            value={name}
            maxLength={20}
            autoComplete="off"
            onChange={(e) => {
              setName(e.target.value)
              setError('')
              setMessage('')
            }}
            className="min-w-0 flex-1 rounded-2xl border-2 border-line bg-white px-4 py-2.5 text-base outline-none focus:border-[#4AA3DF]"
          />
          <button type="submit" className="care-btn shrink-0 rounded-2xl border-sun-dark bg-sun px-4 font-semibold">
            บันทึกชื่อ
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-berry">{error}</p>}
        {message && <p className="mt-2 text-sm text-[#3E7A2A]">{message}</p>}
      </section>

      {/* โหมดเดโม */}
      {demo && <section>
        <h2 className="text-lg font-bold">ทดลองระบบเวลา</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-ink/70">
          ย้อนเวลาที่บันทึกไว้ แล้วเปิดแอปใหม่ ให้ผลเหมือนผู้ใช้ปิดแอปไปจริง ๆ
        </p>
        <p className="mt-3 text-[15px] font-semibold">จำลองว่าปิดแอปไป</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {SKIPS.map((s) => (
            <button
              key={s.hours}
              type="button"
              onClick={() => onSimulateAway(s.hours)}
              className="care-btn rounded-2xl bg-white px-1 py-2.5 text-[15px] font-semibold"
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>}

      {/* เริ่มใหม่ */}
      <section>
        <h2 className="text-lg font-bold">เริ่มเลี้ยงใหม่</h2>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="care-btn mt-2 w-full rounded-2xl bg-white py-3 font-semibold text-berry"
          >
            ลบข้อมูลและเริ่มใหม่
          </button>
        ) : (
          <div className="mt-2 rounded-2xl border-2 border-berry/40 bg-berry/5 p-4">
            <p className="text-[15px]">
              ข้อมูลทั้งหมดของ {pet.name} รวมถึงเลเวลและสมุดบันทึกจะหายไป
              {account.mode === 'user' ? ' (ลบจากบัญชีบนคลาวด์ด้วย)' : ''} กู้คืนไม่ได้
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="care-btn rounded-2xl bg-white py-2.5 font-semibold"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={onReset}
                className="care-btn rounded-2xl border-[#B8363A] bg-berry py-2.5 font-semibold text-white"
              >
                ยืนยัน ลบข้อมูล
              </button>
            </div>
          </div>
        )}
      </section>

      <button type="button" onClick={tapAppName} className="block w-full select-none py-2 text-center text-sm text-ink/40">
        {APP_FULL_NAME}
      </button>
      </div>
    </div>
  )
}
