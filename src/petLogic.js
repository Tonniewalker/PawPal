// ===== Logic ของสัตว์เลี้ยง =====
import { ACHIEVEMENTS, COINS, DATA_VERSION, DEFAULT_SPECIES, EXP_PER_LEVEL, FOODS, GAME, LOW, MISSIONS, MISSIONS_PER_DAY, OUTFITS, SLEEP, START_COINS, START_VALUE, STARTER_FOODS } from './config'
import { getSpecies, isSpecies } from './species'

export const MINUTE = 60 * 1000
export const HOUR = 60 * MINUTE
export const DAY = 24 * HOUR

const clamp = (n) => Math.min(100, Math.max(0, n))
const num = (v, fallback) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback)

export function createPet({ name, species = DEFAULT_SPECIES }, now) {
  return {
    version: DATA_VERSION,
    species,
    name,
    food: START_VALUE,
    fun: START_VALUE,
    clean: START_VALUE,
    energy: START_VALUE,
    asleep: false, // กำลังนอน
    exp: 0,
    coins: START_COINS,
    inventory: { ...STARTER_FOODS }, // อาหารที่มี
    lastBonusDay: null, // วันที่รับโบนัสรายวันล่าสุด
    streak: 1, // เข้าเล่นต่อเนื่องกี่วัน
    bestStreak: 1,
    counts: {}, // ตัวนับการดูแลทั้งหมด
    today: newToday(dayKey(now)), // ภารกิจวันนี้
    achievements: [], // ความสำเร็จที่รับรางวัลแล้ว
    wardrobe: [], // ชุดที่มี
    worn: { head: null, face: null, body: null }, // ชุดที่ใส่อยู่
    adoptedAt: now,
    lastUpdated: now, // เวลาที่คำนวณค่าสถานะล่าสุด
  }
}

// แปลงข้อมูลที่โหลดมาเป็นรุ่นปัจจุบัน
export function normalizePet(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.name !== 'string') return null
  if (!['food', 'fun', 'exp', 'lastUpdated'].every((k) => typeof raw[k] === 'number')) return null

  const pet = { ...raw }
  // รวมค่าน้ำเข้ากับความอิ่ม
  if (typeof pet.water === 'number') {
    pet.food = (pet.food + pet.water) / 2
    delete pet.water
  }
  // ฟิลด์ที่เลิกใช้
  delete pet.bestScore
  delete pet.gameDay
  delete pet.gameCoinsToday
  return {
    ...pet,
    version: DATA_VERSION,
    species: isSpecies(pet.species) ? pet.species : DEFAULT_SPECIES,
    clean: num(pet.clean, START_VALUE),
    energy: num(pet.energy, START_VALUE),
    asleep: pet.asleep === true,
    coins: Math.max(0, Math.floor(num(pet.coins, START_COINS))),
    inventory: normalizeInventory(pet.inventory ?? STARTER_FOODS),
    lastBonusDay: typeof pet.lastBonusDay === 'string' ? pet.lastBonusDay : null,
    streak: Math.max(1, Math.floor(num(pet.streak, 1))),
    bestStreak: Math.max(1, Math.floor(num(pet.bestStreak, num(pet.streak, 1)))),
    counts: normalizeCounts(pet.counts),
    today: normalizeToday(pet.today),
    achievements: Array.isArray(pet.achievements) ? pet.achievements.filter((id) => ACHIEVEMENTS[id]) : [],
    ...normalizeWardrobe(pet.wardrobe, pet.worn),
    adoptedAt: num(pet.adoptedAt, pet.lastUpdated),
  }
}

function normalizeCounts(raw) {
  const counts = {}
  for (const [key, value] of Object.entries(raw ?? {})) {
    const n = Math.floor(num(value, 0))
    if (n > 0) counts[key] = n
  }
  return counts
}

function normalizeToday(raw) {
  if (!raw || typeof raw.day !== 'string') return null
  const missions = Array.isArray(raw.missions) ? raw.missions.filter((id) => MISSIONS[id]) : []
  if (!missions.length) return null
  return {
    day: raw.day,
    missions,
    counts: normalizeCounts(raw.counts),
    claimed: Array.isArray(raw.claimed) ? raw.claimed.filter((id) => missions.includes(id)) : [],
  }
}

// ตรวจตู้เสื้อผ้า
function normalizeWardrobe(rawOwned, rawWorn) {
  const wardrobe = Array.isArray(rawOwned) ? [...new Set(rawOwned.filter((id) => OUTFITS[id]))] : []
  const worn = { head: null, face: null, body: null }
  for (const slot of Object.keys(worn)) {
    const id = rawWorn?.[slot]
    if (wardrobe.includes(id) && OUTFITS[id].slot === slot) worn[slot] = id
  }
  return { wardrobe, worn }
}

// ตรวจกระเป๋าอาหาร
function normalizeInventory(raw) {
  const inventory = {}
  for (const key of Object.keys(FOODS)) {
    const count = Math.floor(num(raw?.[key], 0))
    if (FOODS[key].price > 0 && count > 0) inventory[key] = count
  }
  return inventory
}

// จำนวนอาหารที่มี (ของฟรี = Infinity)
export function foodCount(pet, key) {
  return FOODS[key].price === 0 ? Infinity : (pet.inventory[key] ?? 0)
}

// วันที่แบบ YYYY-MM-DD
export function dayKey(ts) {
  const d = new Date(ts)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// เปลี่ยนค่าตามเวลาที่ผ่านไป (ตอนหลับพลังงานเพิ่ม)
export function decay(pet, hours) {
  const rate = getSpecies(pet.species).decay
  return {
    ...pet,
    food: clamp(pet.food - rate.food * hours),
    fun: clamp(pet.fun - rate.fun * hours),
    clean: clamp(pet.clean - rate.clean * hours),
    energy: clamp(pet.asleep ? pet.energy + SLEEP.recoverPerHour * hours : pet.energy - rate.energy * hours),
  }
}

// คำนวณค่าสถานะ ณ เวลา now จาก lastUpdated
export function applyTime(pet, now) {
  const hours = Math.max(0, (now - pet.lastUpdated) / HOUR)
  return { ...decay(pet, hours), lastUpdated: now }
}

// สร้างรายการในสมุดบันทึก
export function makeDiaryEntry(type, text, at = Date.now()) {
  return { id: `${at}-${Math.random().toString(36).slice(2, 7)}`, type, text, at }
}

// อารมณ์ตามค่าสถานะ
const MOODS = {
  asleep: { face: 'sleep', label: 'หลับอยู่', emoji: '💤' },
  happy: { face: 'happy', label: 'มีความสุขมาก', emoji: '🥰' },
  ok: { face: 'normal', label: 'อารมณ์ดี', emoji: '😊' },
  hungry: { face: 'hungry', label: 'หิวข้าว', emoji: '🤤' },
  tired: { face: 'thirsty', label: 'เหนื่อย', emoji: '🥱' }, // หน้าหอบลิ้นห้อย
  dirty: { face: 'normal', label: 'ตัวเลอะ', emoji: '🫧' },
  lonely: { face: 'sad', label: 'เหงา', emoji: '🥺' },
  sad: { face: 'sad', label: 'เศร้ามาก', emoji: '😭' },
}

export function getMood(pet) {
  if (pet.asleep) return MOODS.asleep
  const { food, fun, clean, energy } = pet
  const lowCount = [food, fun, clean, energy].filter((v) => v < LOW).length
  if (lowCount >= 2) return MOODS.sad
  if (food < LOW) return MOODS.hungry
  if (energy < LOW) return MOODS.tired
  if (fun < LOW) return MOODS.lonely
  if (clean < LOW) return MOODS.dirty
  if (food >= 70 && fun >= 70 && clean >= 70 && energy >= 70) return MOODS.happy
  return MOODS.ok
}

// เลเวลจาก EXP
export function getLevel(exp) {
  return {
    level: Math.floor(exp / EXP_PER_LEVEL) + 1,
    progress: exp % EXP_PER_LEVEL,
  }
}

// ช่วงวัยตามเลเวล
export function getStage(level, species) {
  const { noun } = getSpecies(species)
  if (level >= 6) return { name: `${noun}โตเต็มวัย`, scale: 1 }
  if (level >= 3) return { name: `${noun}วัยรุ่น`, scale: 0.9 }
  return { name: `ลูก${noun}`, scale: 0.8 }
}

// แปลงมิลลิวินาทีเป็นข้อความ
export function formatDuration(ms) {
  const minutes = Math.floor(ms / MINUTE)
  const days = Math.floor(minutes / (24 * 60))
  const hours = Math.floor((minutes % (24 * 60)) / 60)
  const mins = minutes % 60
  if (days > 0) return hours > 0 ? `${days} วัน ${hours} ชั่วโมง` : `${days} วัน`
  if (hours > 0) return mins > 0 ? `${hours} ชั่วโมง ${mins} นาที` : `${hours} ชั่วโมง`
  return `${Math.max(1, mins)} นาที`
}

// ช่วงเวลาของวัน
export function getTimeOfDay(now) {
  const hour = new Date(now).getHours()
  if (hour >= 6 && hour < 17) return 'day'
  if (hour >= 17 && hour < 19) return 'evening'
  return 'night'
}

// ===== ภารกิจรายวัน =====

// สุ่มภารกิจจากวันที่ (วันเดียวกันได้ชุดเดิม)
export function pickMissions(day) {
  let seed = [...day].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 2 ** 32
  }
  const ids = Object.keys(MISSIONS)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids.slice(0, MISSIONS_PER_DAY)
}

function newToday(day) {
  return { day, missions: pickMissions(day), counts: {}, claimed: [] }
}

// ภารกิจของวันนี้ (ขึ้นวันใหม่ = ชุดใหม่)
export function currentToday(pet, now) {
  const day = dayKey(now)
  return pet.today?.day === day ? pet.today : newToday(day)
}

// เพิ่มตัวนับ (ทั้งหมด + วันนี้)
export function track(pet, stat, now, n = 1) {
  const today = currentToday(pet, now)
  return {
    ...pet,
    counts: { ...pet.counts, [stat]: (pet.counts[stat] ?? 0) + n },
    today: { ...today, counts: { ...today.counts, [stat]: (today.counts[stat] ?? 0) + n } },
  }
}

// เหรียญจากมินิเกมที่ยังได้อีกวันนี้
export function gameCoinsLeft(pet, now) {
  return Math.max(0, GAME.dailyCoinCap - (currentToday(pet, now).counts.gameCoins ?? 0))
}

// สถานะภารกิจ: [{ id, progress, done, claimed }]
export function missionList(pet, now) {
  const today = currentToday(pet, now)
  return today.missions.map((id) => {
    const m = MISSIONS[id]
    const progress = Math.min(m.goal, today.counts[m.stat] ?? 0)
    return { id, ...m, progress, done: progress >= m.goal, claimed: today.claimed.includes(id) }
  })
}

// ===== เข้าเล่นต่อเนื่อง =====

// วันต่อเนื่องเมื่อเปิดแอปวันใหม่
export function nextStreak(pet, now) {
  return pet.lastBonusDay === dayKey(now - DAY) ? pet.streak + 1 : 1
}

// โบนัสรายวันตามวันต่อเนื่อง
export function dailyBonus(streak) {
  return COINS.daily + (Math.min(streak, COINS.streakMaxDays) - 1) * COINS.streakStep
}

// ===== ความสำเร็จ =====

function statValue(pet, stat, now) {
  switch (stat) {
    case 'level':
      return getLevel(pet.exp).level
    case 'wardrobe':
      return pet.wardrobe.length
    case 'streak':
      return pet.bestStreak
    case 'days':
      return Math.floor((now - pet.adoptedAt) / DAY) + 1
    default:
      return pet.counts[stat] ?? 0
  }
}

// สถานะความสำเร็จ: [{ id, progress, done, claimed }]
export function achievementList(pet, now) {
  return Object.entries(ACHIEVEMENTS).map(([id, a]) => {
    const progress = Math.min(a.goal, statValue(pet, a.stat, now))
    return { id, ...a, progress, done: progress >= a.goal, claimed: pet.achievements.includes(id) }
  })
}

// จำนวนรางวัลที่รอรับ
export function claimableCount(pet, now) {
  const ready = (list) => list.filter((x) => x.done && !x.claimed).length
  return ready(missionList(pet, now)) + ready(achievementList(pet, now))
}
