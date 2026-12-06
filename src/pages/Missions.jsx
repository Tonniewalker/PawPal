import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Coin } from '../components/TopBar'
import { COINS } from '../config'
import { achievementList, dailyBonus, missionList } from '../petLogic'

// ===== ภารกิจ + ความสำเร็จ =====
export default function Missions({ pet, now, care }) {
  const [tab, setTab] = useState('daily')
  const [flash, setFlash] = useState(null) // { id, coins }

  const missions = missionList(pet, now)
  const achievements = achievementList(pet, now)
  const ready = (list) => list.filter((x) => x.done && !x.claimed).length

  function claim(id, fn) {
    const result = fn(id)
    if (!result.ok) return
    setFlash({ id, coins: result.coins, at: Date.now() })
    setTimeout(() => setFlash(null), 900)
  }

  const coins = (
    <span className="flex items-center gap-1.5 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_3px_0_rgba(46,58,89,0.12)]" aria-label={`มีเหรียญ ${pet.coins}`}>
      <Coin />
      <span className="text-base font-bold tabular-nums">{pet.coins}</span>
    </span>
  )

  const tabs = [
    { key: 'daily', label: '📋 ภารกิจวันนี้', count: ready(missions) },
    { key: 'achievements', label: '🏆 ความสำเร็จ', count: ready(achievements) },
  ]

  return (
    <div className="mx-auto min-h-screen max-w-[440px] bg-paper pb-8">
      <PageHeader title="ภารกิจ" right={coins} />

      <StreakCard streak={pet.streak} />

      <div role="tablist" aria-label="หมวดภารกิจ" className="mx-5 mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-line p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`relative rounded-xl py-2 font-semibold ${tab === t.key ? 'bg-white shadow-sm' : 'text-ink/60'}`}
          >
            {t.label}
            {t.count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-berry px-1 text-xs font-bold text-white">
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <ul className="mx-5 mt-4 space-y-3">
        {(tab === 'daily' ? missions : achievements).map((x) => (
          <li key={x.id} className={`relative flex items-center gap-3 rounded-2xl border-2 bg-white p-3 ${x.done && !x.claimed ? 'border-sun' : 'border-line'}`}>
            <span className={`text-3xl ${x.claimed ? 'opacity-40' : ''}`} aria-hidden="true">
              {x.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight">{x.label}</p>
              {x.desc && <p className="text-sm text-ink/60">{x.desc}</p>}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={x.label} aria-valuemin={0} aria-valuemax={x.goal} aria-valuenow={x.progress}>
                  <div className="h-full rounded-full bg-leaf transition-[width] duration-500" style={{ width: `${(x.progress / x.goal) * 100}%` }} />
                </div>
                <span className="text-xs tabular-nums text-ink/60">
                  {x.progress}/{x.goal}
                </span>
              </div>
            </div>
            <Reward item={x} onClaim={() => claim(x.id, tab === 'daily' ? care.claimMission : care.claimAchievement)} />
            {flash?.id === x.id && (
              <span key={flash.at} className="pop-up pointer-events-none absolute right-6 top-0 font-bold text-[#3E7A2A]">
                +{flash.coins}
              </span>
            )}
          </li>
        ))}
      </ul>
      {tab === 'daily' && <p className="mx-5 mt-4 text-center text-sm text-ink/60">ภารกิจใหม่ทุกวันตอนเที่ยงคืน</p>}
    </div>
  )
}

// ปุ่มรับรางวัล / ป้ายราคา
function Reward({ item, onClaim }) {
  if (item.claimed) return <span className="w-20 text-center text-sm font-semibold text-[#3E7A2A]">✓ รับแล้ว</span>
  if (item.done) {
    return (
      <button
        type="button"
        onClick={onClaim}
        aria-label={`รับรางวัล ${item.coins} เหรียญ`}
        className="care-btn flex w-20 items-center justify-center gap-1 rounded-2xl border-sun-dark bg-sun py-2 font-bold"
      >
        รับ <Coin size={16} />
      </button>
    )
  }
  return (
    <span className="flex w-20 items-center justify-center gap-1 text-sm font-semibold text-ink/60">
      +{item.coins} <Coin size={16} />
    </span>
  )
}

// แถบวันต่อเนื่อง 1–7 วัน
function StreakCard({ streak }) {
  const days = Array.from({ length: COINS.streakMaxDays }, (_, i) => i + 1)
  const reached = Math.min(streak, COINS.streakMaxDays)
  return (
    <section className="mx-5 mt-2 rounded-3xl bg-white p-4 shadow-[0_3px_0_rgba(46,58,89,0.08)]">
      <p className="text-lg font-bold">🔥 เข้าเล่นต่อเนื่อง {streak} วัน</p>
      <p className="text-sm text-ink/60">โบนัสรายวันเพิ่มขึ้นทุกวันที่เข้าเล่นต่อกัน ถ้าขาดวันจะเริ่มนับใหม่</p>
      <ol className="mt-3 grid grid-cols-7 gap-1">
        {days.map((d) => (
          <li
            key={d}
            className={`flex flex-col items-center rounded-xl py-1.5 text-xs ${d <= reached ? 'bg-sun font-bold' : 'bg-paper text-ink/50'} ${d === reached ? 'ring-2 ring-sun-dark' : ''}`}
          >
            <span>วัน {d}{d === COINS.streakMaxDays ? '+' : ''}</span>
            <span className="tabular-nums">{dailyBonus(d)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
