"use client"

import { useState } from "react"
import { useTodayTimes } from "@/lib/use-prayer-times"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const months = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
]
const dayNames = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"]

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${d}-${m}-${y}`
}

// Dini günler (2026 - Miladi tarih bazlı)
const religiousDays = [
  { month: 0, day: 15, name: "Miraç Kandili", description: "Peygamberimizin miraç mucizesi" },
  { month: 1, day: 2, name: "Berat Kandili", description: "Afiyet ve kurtuluş gecesi" },
  { month: 1, day: 19, name: "Ramazanın Başlangıcı", description: "Ramazan ayı başlangıcı" },
  { month: 2, day: 14, name: "Rumi Yılbaşı", description: "Hicri takvimin yeni yılı" },
  { month: 2, day: 16, name: "Kadir Gecesi", description: "Kur'an-ı Kerim'in indirildiği gece" },
  { month: 2, day: 19, name: "Ramazan Bayramı Arefesi", description: "Ramazan Bayramı öncesi" },
  { month: 2, day: 20, name: "Ramazan Bayramı 1. Gün", description: "Ramazan Bayramı" },
  { month: 2, day: 21, name: "Ramazan Bayramı 2. Gün", description: "Ramazan Bayramı" },
  { month: 2, day: 22, name: "Ramazan Bayramı 3. Gün", description: "Ramazan Bayramı" },
  { month: 4, day: 26, name: "Kurban Bayramı Arefesi", description: "Kurban Bayramı öncesi" },
  { month: 4, day: 27, name: "Kurban Bayramı 1. Gün", description: "Kurban Bayramı" },
  { month: 4, day: 28, name: "Kurban Bayramı 2. Gün", description: "Kurban Bayramı" },
  { month: 4, day: 29, name: "Kurban Bayramı 3. Gün", description: "Kurban Bayramı" },
  { month: 4, day: 30, name: "Kurban Bayramı 4. Gün", description: "Kurban Bayramı" },
  { month: 5, day: 16, name: "Hicri Yılbaşı", description: "Hicri takvimin yeni yılı" },
  { month: 5, day: 25, name: "Aşure Günü", description: "Muharrem ayının 10. günü" },
  { month: 7, day: 24, name: "Mevlid Kandili", description: "Peygamberimizin doğumu" },
  { month: 11, day: 10, name: "Üç Ayların Başlangıcı", description: "Recep, Şaban, Ramazan ayları" },
  { month: 11, day: 10, name: "Regaib Kandili", description: "Üç ayların başlangıcı" },
]

// Miladi tarih bazlı dini gün kontrolü
function getReligiousDayFromDate(date: Date) {
  for (const dayInfo of religiousDays) {
    if (dayInfo.month === date.getMonth() && dayInfo.day === date.getDate()) {
      return dayInfo
    }
  }
  return null
}

export function WeeklyCalendar({ city, district }: { city: string; district?: string }) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewDate, setViewDate] = useState(new Date())
  const { prayers, hijri, error, isLoading } = useTodayTimes(city, district, selectedDate)

  const changeMonth = (delta: number) => {
    const newDate = new Date(viewDate)
    newDate.setMonth(newDate.getMonth() + delta)
    setViewDate(newDate)
  }

  const goToToday = () => {
    const today = new Date()
    setViewDate(today)
    setSelectedDate(today)
  }

  const selectDate = (day: number) => {
    const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day)
    setSelectedDate(newDate)
  }

  // Ayın günlerini hesapla
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay()
  }

  const daysInMonth = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth())
  const firstDayOfMonth = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth())
  const isToday = (day: number) => {
    const today = new Date()
    return day === today.getDate() && 
           viewDate.getMonth() === today.getMonth() && 
           viewDate.getFullYear() === today.getFullYear()
  }
  const isSelected = (day: number) => {
    return day === selectedDate.getDate() && 
           viewDate.getMonth() === selectedDate.getMonth() && 
           viewDate.getFullYear() === selectedDate.getFullYear()
  }

  const isReligiousDay = (day: number) => {
    const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day)
    return getReligiousDayFromDate(date) !== null
  }

  return (
    <section className="flex flex-col gap-5 pt-2">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Takvim</h2>
        <p className="text-sm text-muted-foreground">{district ? `${city} / ${district}` : city}</p>
      </div>

      {/* Tarih seçici */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-accent"
            aria-label="Önceki ay"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={goToToday}
              className="text-sm font-semibold text-foreground hover:text-primary"
            >
              {months[viewDate.getMonth()]} {viewDate.getFullYear()}
            </button>
          </div>
          
          <button
            type="button"
            onClick={() => changeMonth(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-accent"
            aria-label="Sonraki ay"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Hafta günleri */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {dayNames.map((day) => (
            <div key={day} className="text-xs font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Gün grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Boş günler (ay başındaki boşluklar) */}
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          
          {/* Ayın günleri */}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1
            const religious = isReligiousDay(day)
            return (
              <button
                key={day}
                type="button"
                onClick={() => selectDate(day)}
                className={`relative aspect-square rounded-xl text-sm font-medium transition-colors ${
                  isSelected(day)
                    ? "bg-primary text-primary-foreground"
                    : isToday(day)
                    ? "border-2 border-primary text-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                {day}
                {religious && (
                  <Star className="absolute -top-0.5 -right-0.5 h-3 w-3 fill-accent text-accent dark:fill-orange-500 dark:text-orange-500" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
          Takvim yüklenemedi. Lütfen tekrar deneyin.
        </div>
      ) : isLoading || !prayers ? (
        <div className="h-72 animate-pulse rounded-2xl bg-muted" />
      ) : (
        <DayContent prayers={prayers} selectedDate={selectedDate} />
      )}
    </section>
  )
}

function DayContent({ prayers, selectedDate }: { prayers: import("@/lib/prayer-data").Prayer[]; selectedDate: Date }) {
  const religiousDay = getReligiousDayFromDate(selectedDate)

  return (
    <>
      {/* Dini gün bilgisi */}
      {religiousDay && (
        <div className="mb-4 rounded-2xl border border-accent/50 bg-accent/10 px-4 py-3">
          <div className="flex items-start gap-3">
            <Star className="mt-0.5 h-5 w-5 text-accent fill-accent dark:text-orange-500 dark:fill-orange-500" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-accent-foreground">
                {religiousDay.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {religiousDay.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Namaz vakitleri */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {prayers.map((p, i) => (
          <div
            key={p.key}
            className={`flex items-center justify-between px-4 py-3.5 ${
              i !== prayers.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <span className="text-sm font-medium text-foreground">{p.name}</span>
            <span className="font-mono text-base font-semibold tabular-nums text-foreground">
              {p.time}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}
