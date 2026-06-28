// Dini gün ve geceler verileri (Hicri aylara göre)
export interface ReligiousDay {
  name: string
  description: string
  type: "gece" | "gün"
  hijriMonth: number // 1-12
  hijriDay: number
}

export const religiousDays: ReligiousDay[] = [
  {
    name: "Regaib Kandili",
    description: "Üç ayların başlangıcı, rahmet ve bereket gecesi",
    type: "gece",
    hijriMonth: 7,
    hijriDay: 1,
  },
  {
    name: "Miraç Kandili",
    description: "Peygamberimizin miraç mucizesi",
    type: "gece",
    hijriMonth: 7,
    hijriDay: 27,
  },
  {
    name: "Berat Kandili",
    description: "Afiyet ve kurtuluş gecesi",
    type: "gece",
    hijriMonth: 8,
    hijriDay: 15,
  },
  {
    name: "Ramazan Bayramı (1. Gün)",
    description: "Ramazan ayının sonunda kutlanan bayram",
    type: "gün",
    hijriMonth: 10,
    hijriDay: 1,
  },
  {
    name: "Arefe Günü",
    description: "Kurban Bayramı öncesi oruç tutulan gün",
    type: "gün",
    hijriMonth: 12,
    hijriDay: 9,
  },
  {
    name: "Kurban Bayramı (1. Gün)",
    description: "Kurban kesme bayramı",
    type: "gün",
    hijriMonth: 12,
    hijriDay: 10,
  },
  {
    name: "Kadir Gecesi",
    description: "Kur'an-ı Kerim'in indirildiği gece",
    type: "gece",
    hijriMonth: 9,
    hijriDay: 27,
  },
  {
    name: "Ashura Günü",
    description: "Muharrem ayının 10. günü",
    type: "gün",
    hijriMonth: 1,
    hijriDay: 10,
  },
]

// Hicri tarihinden miladi tarihe dönüşüm (yaklaşık)
export function getReligiousDaysInWeek(startDate: Date): ReligiousDay[] {
  const daysInWeek: ReligiousDay[] = []
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    
    // Hicri ay ve gün hesaplama (yaklaşık formül)
    const gregorianYear = date.getFullYear()
    const gregorianMonth = date.getMonth() + 1
    const gregorianDay = date.getDate()
    
    // Hicri yıl hesaplama (yaklaşık)
    const hijriYear = Math.floor((gregorianYear - 622) * 33 / 32)
    const baseHijriDate = new Date(622, 6, 16) // Hicri takvim başlangıcı
    const daysSinceHijri = Math.floor((date.getTime() - baseHijriDate.getTime()) / (1000 * 60 * 60 * 24))
    const hijriYearApprox = Math.floor(daysSinceHijri / 354.37) + 1
    const daysInCurrentHijriYear = daysSinceHijri % 354.37
    const hijriMonthApprox = Math.floor(daysInCurrentHijriYear / 29.5) + 1
    const hijriDayApprox = Math.floor(daysInCurrentHijriYear % 29.5) + 1
    
    // Dini günleri kontrol et
    for (const day of religiousDays) {
      if (day.hijriMonth === hijriMonthApprox && day.hijriDay === hijriDayApprox) {
        daysInWeek.push({
          ...day,
          // Tarihi de ekle
        })
      }
    }
  }
  
  return daysInWeek
}

// Belirli bir tarihin dini gün olup olmadığını kontrol et
export function getReligiousDayForDate(date: Date): ReligiousDay | null {
  const gregorianYear = date.getFullYear()
  const baseHijriDate = new Date(622, 7, 16) // Hicri takvim başlangıcı (16 Temmuz 622)
  const daysSinceHijri = Math.floor((date.getTime() - baseHijriDate.getTime()) / (1000 * 60 * 60 * 24))
  const hijriYearApprox = Math.floor(daysSinceHijri / 354.37) + 1
  const daysInCurrentHijriYear = daysSinceHijri % 354.37
  const hijriMonthApprox = Math.floor(daysInCurrentHijriYear / 29.5) + 1
  const hijriDayApprox = Math.floor(daysInCurrentHijriYear % 29.5) + 1
  
  for (const day of religiousDays) {
    if (day.hijriMonth === hijriMonthApprox && day.hijriDay === hijriDayApprox) {
      return day
    }
  }
  
  return null
}
