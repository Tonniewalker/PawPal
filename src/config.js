// ===== การตั้งค่าแอป =====

// ชื่อแอป
export const APP_NAME = 'PawPal'
export const APP_FULL_NAME = 'PawPal เลี้ยงสัตว์'

// รุ่นของโครงข้อมูล
export const DATA_VERSION = 7

// ชนิดสัตว์เริ่มต้น
export const DEFAULT_SPECIES = 'dog'

// key ใน localStorage
export const STORAGE_KEYS = {
  pet: 'pawpal:pet',
  diary: 'pawpal:diary',
  guest: 'pawpal:guest', // เลือกเล่นแบบ Guest แล้ว
  demo: 'pawpal:demo', // เปิดปุ่มจำลองเวลา
  // key ข้อมูลรุ่นแรก
  legacyDog: 'dog',
  legacyDiary: 'diary',
}

// จำนวนบันทึกสูงสุด
export const DIARY_LIMIT = 300

// ค่าสถานะเริ่มต้น (เต็ม 100)
export const START_VALUE = 80

export const LOW = 30 // ค่าต่ำ
export const FULL = 90 // ค่าเต็ม ดูแลเพิ่มไม่ได้
export const EXP_PER_LEVEL = 100

// หายไปนานเท่านี้ขึ้นไปจะแสดงการ์ดต้อนรับกลับ
export const AWAY_NOTICE_MS = 30 * 60 * 1000 // 30 นาที

// ค่าสถานะและห้องที่ใช้ดูแล
export const STATS = [
  { key: 'food', label: 'ความอิ่ม', short: 'อิ่ม', icon: '🍖', room: 'kitchen' },
  { key: 'fun', label: 'ความสุข', short: 'สุข', icon: '😊', room: 'living' },
  { key: 'clean', label: 'ความสะอาด', short: 'สะอาด', icon: '🛁', room: 'bathroom' },
  { key: 'energy', label: 'พลังงาน', short: 'พลังงาน', icon: '🌙', room: 'bedroom' },
]

// ===== การดูแลในแต่ละห้อง =====

// หมวดอาหาร = ชั้นในร้าน
export const FOOD_GROUPS = [
  { key: 'meal', label: 'มื้อหลัก', verb: 'กิน' },
  { key: 'snack', label: 'ของว่าง', verb: 'กิน' },
  { key: 'drink', label: 'เครื่องดื่ม', verb: 'ดื่ม' },
]

// อาหาร (price 0 = ฟรีไม่จำกัด)
export const FOODS = {
  // มื้อหลัก
  kibble: { group: 'meal', label: 'ข้าวเม็ด', icon: '🥣', food: 6, exp: 2, price: 0 },
  omelet: { group: 'meal', label: 'ไข่ดาว', icon: '🍳', food: 10, exp: 6, price: 8 },
  fish: { group: 'meal', label: 'ปลาย่าง', icon: '🐟', food: 14, exp: 8, price: 12 },
  meat: { group: 'meal', label: 'เนื้อ', icon: '🍖', food: 15, exp: 10, price: 15 },
  chicken: { group: 'meal', label: 'น่องไก่', icon: '🍗', food: 15, exp: 10, price: 15 },
  noodles: { group: 'meal', label: 'ก๋วยเตี๋ยว', icon: '🍜', food: 18, exp: 11, price: 18 },
  curry: { group: 'meal', label: 'ข้าวแกง', icon: '🍛', food: 20, exp: 12, price: 20 },
  spaghetti: { group: 'meal', label: 'สปาเกตตี', icon: '🍝', food: 20, exp: 12, price: 22 },
  burger: { group: 'meal', label: 'แฮมเบอร์เกอร์', icon: '🍔', food: 24, fun: 4, exp: 14, price: 28 },
  pizza: { group: 'meal', label: 'พิซซ่า', icon: '🍕', food: 26, fun: 6, exp: 16, price: 32 },
  // ของว่าง
  apple: { group: 'snack', label: 'แอปเปิล', icon: '🍎', food: 8, fun: 4, exp: 6, price: 10 },
  banana: { group: 'snack', label: 'กล้วย', icon: '🍌', food: 8, fun: 4, exp: 6, price: 10 },
  strawberry: { group: 'snack', label: 'สตรอว์เบอร์รี', icon: '🍓', food: 6, fun: 6, exp: 6, price: 12 },
  cookie: { group: 'snack', label: 'คุกกี้', icon: '🍪', food: 5, fun: 8, exp: 6, price: 12 },
  popcorn: { group: 'snack', label: 'ป๊อปคอร์น', icon: '🍿', food: 6, fun: 8, exp: 7, price: 14 },
  candy: { group: 'snack', label: 'อมยิ้ม', icon: '🍭', food: 3, fun: 10, exp: 6, price: 15 },
  donut: { group: 'snack', label: 'โดนัท', icon: '🍩', food: 10, fun: 10, exp: 9, price: 20 },
  pudding: { group: 'snack', label: 'พุดดิ้ง', icon: '🍮', food: 10, fun: 10, exp: 9, price: 22 },
  icecream: { group: 'snack', label: 'ไอศกรีม', icon: '🍦', food: 8, fun: 14, exp: 10, price: 25 },
  cake: { group: 'snack', label: 'เค้ก', icon: '🍰', food: 20, fun: 15, exp: 15, price: 35 },
  // เครื่องดื่ม
  water: { group: 'drink', label: 'น้ำเปล่า', icon: '💧', food: 4, exp: 1, price: 0 },
  milk: { group: 'drink', label: 'นม', icon: '🥛', food: 10, exp: 6, price: 8 },
  juice: { group: 'drink', label: 'น้ำผลไม้', icon: '🧃', food: 8, fun: 4, exp: 6, price: 10 },
  coconut: { group: 'drink', label: 'น้ำมะพร้าว', icon: '🥥', food: 8, fun: 4, exp: 6, price: 12 },
  lemonade: { group: 'drink', label: 'น้ำมะนาว', icon: '🍋', food: 6, fun: 6, exp: 6, price: 12 },
  greentea: { group: 'drink', label: 'ชาเขียว', icon: '🍵', food: 6, fun: 6, exp: 6, price: 14 },
  cocoa: { group: 'drink', label: 'โกโก้ร้อน', icon: '☕', food: 8, fun: 8, exp: 8, price: 16 },
  soda: { group: 'drink', label: 'น้ำอัดลม', icon: '🥤', food: 5, fun: 10, exp: 7, price: 16 },
  smoothie: { group: 'drink', label: 'สมูทตี้', icon: '🍹', food: 10, fun: 10, exp: 9, price: 20 },
  bubbletea: { group: 'drink', label: 'ชานมไข่มุก', icon: '🧋', food: 12, fun: 12, exp: 10, price: 25 },
}

// ===== เหรียญ =====
export const START_COINS = 50 // เหรียญตอนรับเลี้ยง
export const STARTER_FOODS = { meat: 2, milk: 2, apple: 2 } // อาหารเริ่มต้น
export const COINS = {
  perExp: 0.5, // เหรียญต่อ EXP
  levelUp: 30, // เลเวลอัป
  daily: 20, // โบนัสรายวัน
  streakStep: 5, // เข้าเล่นต่อเนื่อง: เพิ่มวันละ
  streakMaxDays: 7, // เพิ่มได้ถึงวันที่
}

// ===== ภารกิจรายวัน =====
// สุ่มวันละ count ข้อ · stat = ตัวนับของวันนั้น
export const MISSIONS_PER_DAY = 3
export const MISSIONS = {
  feed: { label: 'ให้อาหาร 3 ครั้ง', icon: '🍖', stat: 'feed', goal: 3, coins: 15 },
  drink: { label: 'ให้ดื่มน้ำ 2 ครั้ง', icon: '💧', stat: 'drink', goal: 2, coins: 15 },
  pat: { label: 'ลูบตัว 10 ครั้ง', icon: '🤚', stat: 'pat', goal: 10, coins: 15 },
  wash: { label: 'อาบน้ำ 1 ครั้ง', icon: '🛁', stat: 'wash', goal: 1, coins: 15 },
  toy: { label: 'เล่นโยนของเล่น 3 ครั้ง', icon: '🧸', stat: 'toy', goal: 3, coins: 15 },
  game: { label: 'เล่น Catch the Food 1 รอบ', icon: '🎮', stat: 'game', goal: 1, coins: 20 },
  sleep: { label: 'พาเข้านอน 1 ครั้ง', icon: '🌙', stat: 'sleep', goal: 1, coins: 15 },
  buy: { label: 'ซื้อของในร้าน 1 ชิ้น', icon: '🛒', stat: 'buy', goal: 1, coins: 15 },
}

// ===== ความสำเร็จ =====
// stat: ตัวนับรวม หรือ level / wardrobe / streak / days
export const ACHIEVEMENTS = {
  firstMeal: { label: 'มื้อแรก', desc: 'ให้อาหารครั้งแรก', icon: '🥣', stat: 'feed', goal: 1, coins: 10 },
  foodie: { label: 'นักชิม', desc: 'ให้อาหาร 50 ครั้ง', icon: '🍕', stat: 'feed', goal: 50, coins: 50 },
  petting: { label: 'มือนุ่ม', desc: 'ลูบตัว 100 ครั้ง', icon: '🤚', stat: 'pat', goal: 100, coins: 40 },
  clean: { label: 'หอมสะอาด', desc: 'อาบน้ำ 20 ครั้ง', icon: '🫧', stat: 'wash', goal: 20, coins: 40 },
  sleepy: { label: 'นอนหลับฝันดี', desc: 'เข้านอน 10 ครั้ง', icon: '🌙', stat: 'sleep', goal: 10, coins: 30 },
  gamer: { label: 'นักเล่นเกม', desc: 'เล่น Catch the Food 10 รอบ', icon: '🎮', stat: 'game', goal: 10, coins: 40 },
  fetcher: { label: 'คาบเก่ง', desc: 'คาบของเล่นกลับมา 30 ครั้ง', icon: '🧸', stat: 'toy', goal: 30, coins: 40 },
  fashion: { label: 'แฟชั่นนิสต้า', desc: 'มีชุดแต่งตัว 5 ชิ้น', icon: '👒', stat: 'wardrobe', goal: 5, coins: 50 },
  level5: { label: 'โตขึ้นแล้ว', desc: 'ถึง Lv.5', icon: '⭐', stat: 'level', goal: 5, coins: 50 },
  level10: { label: 'ซูเปอร์สตาร์', desc: 'ถึง Lv.10', icon: '🌟', stat: 'level', goal: 10, coins: 100 },
  streak7: { label: 'ไม่ขาดสักวัน', desc: 'เข้าเล่นต่อเนื่อง 7 วัน', icon: '🔥', stat: 'streak', goal: 7, coins: 70 },
  days30: { label: 'เพื่อนรัก', desc: 'เลี้ยงมาครบ 30 วัน', icon: '💖', stat: 'days', goal: 30, coins: 100 },
}

// ===== ตู้เสื้อผ้า =====
// slot: head = หมวก/ที่คาดหัว, face = แว่น/หน้ากาก, body = เสื้อ · level = เลเวลที่ปลดล็อก
export const OUTFIT_SLOTS = [
  { key: 'head', label: 'หมวก' },
  { key: 'face', label: 'แว่นตา' },
  { key: 'body', label: 'เสื้อ' },
]
export const OUTFITS = {
  cap: { label: 'หมวกแก๊ป', slot: 'head', price: 40, level: 2 },
  party: { label: 'หมวกปาร์ตี้', slot: 'head', price: 45, level: 2 },
  bow: { label: 'โบว์ใหญ่', slot: 'head', price: 50, level: 3 },
  beanie: { label: 'หมวกไหมพรม', slot: 'head', price: 60, level: 3 },
  flowers: { label: 'มงกุฎดอกไม้', slot: 'head', price: 70, level: 4 },
  chef: { label: 'หมวกเชฟ', slot: 'head', price: 80, level: 5 },
  cowboy: { label: 'หมวกคาวบอย', slot: 'head', price: 90, level: 5 },
  santa: { label: 'หมวกซานต้า', slot: 'head', price: 100, level: 6 },
  wizard: { label: 'หมวกพ่อมด', slot: 'head', price: 120, level: 7 },
  crown: { label: 'มงกุฎ', slot: 'head', price: 150, level: 8 },
  round: { label: 'แว่นกลม', slot: 'face', price: 40, level: 2 },
  sunglasses: { label: 'แว่นกันแดด', slot: 'face', price: 55, level: 3 },
  heart: { label: 'แว่นหัวใจ', slot: 'face', price: 65, level: 4 },
  star: { label: 'แว่นดาว', slot: 'face', price: 75, level: 5 },
  hero: { label: 'หน้ากากฮีโร่', slot: 'face', price: 110, level: 6 },
  tee: { label: 'เสื้อยืดแดง', slot: 'body', price: 40, level: 2 },
  stripes: { label: 'เสื้อลายทาง', slot: 'body', price: 50, level: 2 },
  hoodie: { label: 'เสื้อฮู้ด', slot: 'body', price: 60, level: 3 },
  overalls: { label: 'เอี๊ยมยีนส์', slot: 'body', price: 70, level: 3 },
  sweater: { label: 'เสื้อไหมพรม', slot: 'body', price: 80, level: 4 },
  hawaii: { label: 'เสื้อฮาวาย', slot: 'body', price: 90, level: 5 },
  sailor: { label: 'ชุดกะลาสี', slot: 'body', price: 100, level: 5 },
  tuxedo: { label: 'ชุดทักซิโด้', slot: 'body', price: 120, level: 6 },
  superhero: { label: 'ชุดซูเปอร์ฮีโร่', slot: 'body', price: 130, level: 7 },
  robe: { label: 'เสื้อคลุมราชา', slot: 'body', price: 150, level: 8 },
}

// ===== ของเล่นในห้องนั่งเล่น =====
export const TOY = {
  fun: 6, // ความสุขที่เพิ่ม
  energyCost: 3, // พลังงานที่ใช้
  minEnergy: 15, // พลังงานขั้นต่ำที่ยอมไปเก็บ
  exp: 5,
}

// ===== มินิเกม Catch the Food =====
export const GAME = {
  durationSec: 30,
  coins: { treat: 1, coin: 3, bad: -2 }, // ขนม / เหรียญ / ขยะ
  dailyCoinCap: 150, // เหรียญจากเกมสูงสุดต่อวัน
  fun: 15, // ความสุขที่เพิ่ม
  energyCost: 10, // พลังงานที่ใช้
  minEnergy: 20, // พลังงานขั้นต่ำที่เล่นได้
  exp: 10,
}

// ลูบตัว: ทุก distance px ได้ fun และ exp
export const PAT = { distance: 140, fun: 5, exp: 4 }

// อาบน้ำ: เกิดฟองทุก bubbleDistance px
export const WASH = { bubbleDistance: 45, cleanPerBubble: 4, maxBubbles: 16, exp: 10 }

// นอน: พลังงานที่ฟื้นต่อชั่วโมง
export const SLEEP = { recoverPerHour: 25 }
