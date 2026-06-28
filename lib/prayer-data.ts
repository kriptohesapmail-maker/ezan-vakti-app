export type PrayerKey = "imsak" | "gunes" | "ogle" | "ikindi" | "aksam" | "yatsi"

export type Prayer = {
  key: PrayerKey
  name: string
  time: string
  isSalah: boolean
}

export const cities = [
  "Adana",
  "Adıyaman",
  "Afyonkarahisar",
  "Ağrı",
  "Amasya",
  "Ankara",
  "Antalya",
  "Ardahan",
  "Artvin",
  "Aydın",
  "Balıkesir",
  "Bartın",
  "Batman",
  "Bayburt",
  "Bilecik",
  "Bingöl",
  "Bitlis",
  "Bolu",
  "Burdur",
  "Bursa",
  "Çanakkale",
  "Çankırı",
  "Çorum",
  "Denizli",
  "Diyarbakır",
  "Düzce",
  "Edirne",
  "Elazığ",
  "Erzincan",
  "Erzurum",
  "Eskişehir",
  "Gaziantep",
  "Giresun",
  "Gümüşhane",
  "Hakkari",
  "Hatay",
  "Iğdır",
  "Isparta",
  "İstanbul",
  "İzmir",
  "Kahramanmaraş",
  "Karabük",
  "Karaman",
  "Kars",
  "Kastamonu",
  "Kayseri",
  "Kırıkkale",
  "Kırklareli",
  "Kırşehir",
  "Kilis",
  "Kocaeli",
  "Konya",
  "Kütahya",
  "Malatya",
  "Manisa",
  "Mardin",
  "Mersin",
  "Muğla",
  "Muş",
  "Nevşehir",
  "Niğde",
  "Ordu",
  "Osmaniye",
  "Rize",
  "Sakarya",
  "Samsun",
  "Siirt",
  "Sinop",
  "Sivas",
  "Şanlıurfa",
  "Şırnak",
  "Tekirdağ",
  "Tokat",
  "Trabzon",
  "Tunceli",
  "Uşak",
  "Van",
  "Yalova",
  "Yozgat",
  "Zonguldak",
] as const

export type City = (typeof cities)[number]

// Aladhan API için Türkçe şehir adlarının İngilizce karşılığı
export const cityToEnglish: Record<string, string> = {
  Adana: "Adana",
  Adıyaman: "Adiyaman",
  Afyonkarahisar: "Afyon",
  Ağrı: "Agri",
  Amasya: "Amasya",
  Ankara: "Ankara",
  Antalya: "Antalya",
  Ardahan: "Ardahan",
  Artvin: "Artvin",
  Aydın: "Aydin",
  Balıkesir: "Balikesir",
  Bartın: "Bartin",
  Batman: "Batman",
  Bayburt: "Bayburt",
  Bilecik: "Bilecik",
  Bingöl: "Bingol",
  Bitlis: "Bitlis",
  Bolu: "Bolu",
  Burdur: "Burdur",
  Bursa: "Bursa",
  Çanakkale: "Canakkale",
  Çankırı: "Cankiri",
  Çorum: "Corum",
  Denizli: "Denizli",
  Diyarbakır: "Diyarbakir",
  Düzce: "Duzce",
  Edirne: "Edirne",
  Elazığ: "Elazig",
  Erzincan: "Erzincan",
  Erzurum: "Erzurum",
  Eskişehir: "Eskisehir",
  Gaziantep: "Gaziantep",
  Giresun: "Giresun",
  Gümüşhane: "Gumushane",
  Hakkari: "Hakkari",
  Hatay: "Hatay",
  Iğdır: "Igdir",
  Isparta: "Isparta",
  İstanbul: "Istanbul",
  İzmir: "Izmir",
  Kahramanmaraş: "Kahramanmaras",
  Karabük: "Karabuk",
  Karaman: "Karaman",
  Kars: "Kars",
  Kastamonu: "Kastamonu",
  Kayseri: "Kayseri",
  Kırıkkale: "Kirikkale",
  Kırklareli: "Kirklareli",
  Kırşehir: "Kirsehir",
  Kilis: "Kilis",
  Kocaeli: "Kocaeli",
  Konya: "Konya",
  Kütahya: "Kutahya",
  Malatya: "Malatya",
  Manisa: "Manisa",
  Mardin: "Mardin",
  Mersin: "Mersin",
  Muğla: "Mugla",
  Muş: "Mus",
  Nevşehir: "Nevsehir",
  Niğde: "Nigde",
  Ordu: "Ordu",
  Osmaniye: "Osmaniye",
  Rize: "Rize",
  Sakarya: "Sakarya",
  Samsun: "Samsun",
  Siirt: "Siirt",
  Sinop: "Sinop",
  Sivas: "Sivas",
  Şanlıurfa: "Sanliurfa",
  Şırnak: "Sirnak",
  Tekirdağ: "Tekirdag",
  Tokat: "Tokat",
  Trabzon: "Trabzon",
  Tunceli: "Tunceli",
  Uşak: "Usak",
  Van: "Van",
  Yalova: "Yalova",
  Yozgat: "Yozgat",
  Zonguldak: "Zonguldak",
}

export const prayerMeta: { key: PrayerKey; name: string; isSalah: boolean }[] = [
  { key: "imsak", name: "İmsak", isSalah: false },
  { key: "gunes", name: "Güneş", isSalah: false },
  { key: "ogle", name: "Öğle", isSalah: true },
  { key: "ikindi", name: "İkindi", isSalah: true },
  { key: "aksam", name: "Akşam", isSalah: true },
  { key: "yatsi", name: "Yatsı", isSalah: true },
]

// Aladhan timings nesnesindeki alan adları (PrayerKey karşılıkları)
const aladhanFieldMap: Record<PrayerKey, string> = {
  imsak: "Imsak",
  gunes: "Sunrise",
  ogle: "Dhuhr",
  ikindi: "Asr",
  aksam: "Maghrib",
  yatsi: "Isha",
}

// "05:42 (+03)" -> "05:42"
function cleanTime(raw: string): string {
  return (raw ?? "").split(" ")[0].trim()
}

export type AladhanTimings = Record<string, string>

// API'den gelen timings nesnesini Prayer dizisine çevir
export function parseTimings(timings: AladhanTimings): Prayer[] {
  return prayerMeta.map((meta) => ({
    ...meta,
    time: cleanTime(timings[aladhanFieldMap[meta.key]]),
  }))
}

export function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

export function formatMinutes(time: string): string {
  return time
}

// Verilen ankine göre aktif ve sonraki vakti hesapla
export function getActiveAndNext(prayers: Prayer[], nowMinutes: number) {
  const sorted = [...prayers]
  let activeIndex = -1
  for (let i = 0; i < sorted.length; i++) {
    if (nowMinutes >= toMinutes(sorted[i].time)) activeIndex = i
  }

  let nextIndex: number
  let crossesMidnight = false
  if (activeIndex === -1) {
    // Gün başında, İmsak'tan önce -> sonraki İmsak
    nextIndex = 0
  } else if (activeIndex === sorted.length - 1) {
    // Yatsı'dan sonra -> ertesi gün İmsak
    nextIndex = 0
    crossesMidnight = true
  } else {
    nextIndex = activeIndex + 1
  }

  const next = sorted[nextIndex]
  let minutesUntilNext = toMinutes(next.time) - nowMinutes
  if (crossesMidnight) minutesUntilNext = 1440 - nowMinutes + toMinutes(next.time)
  if (minutesUntilNext < 0) minutesUntilNext += 1440

  return {
    active: activeIndex === -1 ? null : sorted[activeIndex],
    activeIndex,
    next,
    nextIndex,
    minutesUntilNext,
  }
}

export const weekDays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]

// Kıble açısı (kuzeyden saat yönünde derece) — tüm iller için yaklaşık değerler
export const qiblaDirections: Record<string, number> = {
  Adana: 172,
  Adıyaman: 175,
  Afyonkarahisar: 160,
  Ağrı: 178,
  Amasya: 165,
  Ankara: 165,
  Antalya: 158,
  Ardahan: 176,
  Artvin: 160,
  Aydın: 148,
  Balıkesir: 152,
  Bartın: 155,
  Batman: 178,
  Bayburt: 170,
  Bilecik: 158,
  Bingöl: 177,
  Bitlis: 178,
  Bolu: 160,
  Burdur: 159,
  Bursa: 154,
  Çanakkale: 145,
  Çankırı: 163,
  Çorum: 166,
  Denizli: 150,
  Diyarbakır: 178,
  Düzce: 157,
  Edirne: 142,
  Elazığ: 176,
  Erzincan: 174,
  Erzurum: 175,
  Eskişehir: 162,
  Gaziantep: 178,
  Giresun: 162,
  Gümüşhane: 168,
  Hakkari: 179,
  Hatay: 174,
  Iğdır: 177,
  Isparta: 161,
  İstanbul: 151,
  İzmir: 148,
  Kahramanmaraş: 174,
  Karabük: 158,
  Karaman: 163,
  Kars: 176,
  Kastamonu: 164,
  Kayseri: 168,
  Kırıkkale: 164,
  Kırklareli: 146,
  Kırşehir: 165,
  Kilis: 177,
  Kocaeli: 153,
  Konya: 162,
  Kütahya: 158,
  Malatya: 175,
  Manisa: 150,
  Mardin: 178,
  Mersin: 171,
  Muğla: 147,
  Muş: 177,
  Nevşehir: 166,
  Niğde: 167,
  Ordu: 161,
  Osmaniye: 173,
  Rize: 159,
  Sakarya: 154,
  Samsun: 163,
  Siirt: 178,
  Sinop: 162,
  Sivas: 169,
  Şanlıurfa: 177,
  Şırnak: 179,
  Tekirdağ: 144,
  Tokat: 167,
  Trabzon: 158,
  Tunceli: 176,
  Uşak: 156,
  Van: 178,
  Yalova: 152,
  Yozgat: 166,
  Zonguldak: 156,
}
